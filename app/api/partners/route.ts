import { NextResponse } from 'next/server';
import { site } from '@/lib/content';
import {
  applicationSubject,
  applicationText,
  labelOfModel,
  labelOfType,
  sanitizeApplication,
  validateApplication,
  type PartnerApplication,
} from '@/lib/partners';

/**
 * Partner applications from /partners → email to the team through Resend (https://resend.com/docs/api-reference/emails/send-email).
 *
 * Environment (runtime, never NEXT_PUBLIC_):
 *   RESEND_API_KEY   required. Without it the route answers 503 and the form offers email / WhatsApp instead.
 *   RESEND_FROM      sender on a domain verified in Resend. Default: "Agentiq BD Website <noreply@agentiqbd.com>".
 *   PARTNER_INBOX    where applications go (comma-separated for several). Default: site.email.
 *
 * Nothing is stored here. Spam guards: a hidden honeypot field, a minimum fill time and a per-IP rate limit.
 */

export const dynamic = 'force-dynamic';

const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MIN_FILL_MS = 3000;
// In memory: fine for one container. Resets on redeploy, which is acceptable for a spam brake.
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_LIMIT;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

function emailHtml(a: PartnerApplication) {
  const rows: [string, string][] = [
    ['Partner type', labelOfType(a.type)],
    ['Preferred model', labelOfModel(a.model)],
    ['Name', a.name],
    ['Company', a.company],
    ['Email', a.email],
    ['Phone / WhatsApp', a.phone],
    ['Country', a.country],
    ['Website / LinkedIn', a.website],
    ['Services clients ask for', a.services.join(', ')],
    ['Their clients', a.clients],
    ['Projects they could bring', a.volume],
  ];
  const tr = rows
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 16px 8px 0;color:#6b6b73;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:8px 0;color:#0a0a0b">${esc(v)}</td></tr>`,
    )
    .join('');
  const message = a.message
    ? `<p style="margin:24px 0 6px;color:#6b6b73;font-size:13px;text-transform:uppercase;letter-spacing:.08em">Message</p><p style="margin:0;white-space:pre-line;color:#0a0a0b">${esc(a.message)}</p>`
    : '';
  return `<!doctype html><html><body style="margin:0;background:#f4f4e8;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:15px;line-height:1.5">
<div style="max-width:600px;margin:0 auto;padding:32px 20px">
<div style="background:#ffffff;border-radius:16px;padding:28px">
<p style="margin:0;color:#e84f3d;font-size:12px;letter-spacing:.14em;text-transform:uppercase">New partner application</p>
<h1 style="margin:8px 0 20px;font-size:22px;color:#0a0a0b">${esc(a.company || a.name)}</h1>
<table style="border-collapse:collapse;width:100%">${tr}</table>
${message}
<p style="margin:28px 0 0;font-size:13px;color:#6b6b73">Reply to this email to answer ${esc(a.name)} directly.</p>
</div>
<p style="margin:16px 0 0;font-size:12px;color:#8a8a92;text-align:center">Sent from the partner form on ${esc(site.url.replace('https://', ''))}/partners</p>
</div></body></html>`;
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'bad_request' }, { status: 400 });
  }

  // Bots fill every field, including the hidden one, and submit instantly. Pretend it worked so they move on.
  const startedAt = Number(body.startedAt);
  if ((typeof body.hp === 'string' && body.hp.trim()) || (Number.isFinite(startedAt) && Date.now() - startedAt < MIN_FILL_MS)) {
    return NextResponse.json({ ok: true });
  }

  // The VPS proxy sets X-Real-IP to the visitor's address; X-Forwarded-For can be forged by the client, so it is a fallback.
  const ip = (req.headers.get('x-real-ip') || req.headers.get('x-forwarded-for')?.split(',')[0] || 'unknown').trim();
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: 'rate_limited' }, { status: 429 });
  }

  const a = sanitizeApplication(body.application);
  const errors = validateApplication(a);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, error: 'invalid', fields: errors }, { status: 422 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error('[partners] RESEND_API_KEY is not set; application not sent.');
    return NextResponse.json({ ok: false, error: 'not_configured' }, { status: 503 });
  }

  const to = (process.env.PARTNER_INBOX || site.email)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.RESEND_FROM || 'Agentiq BD Website <noreply@agentiqbd.com>',
        to,
        reply_to: a.email,
        subject: applicationSubject(a),
        html: emailHtml(a),
        text: applicationText(a),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error('[partners] Resend error', res.status, await res.text().catch(() => ''));
      return NextResponse.json({ ok: false, error: 'send_failed' }, { status: 502 });
    }
  } catch (err) {
    console.error('[partners] Resend request failed', err);
    return NextResponse.json({ ok: false, error: 'send_failed' }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
