/**
 * Shared by the form API routes (/api/partners, /api/audit-booking): spam guards and sending email through the
 * Resend REST API (https://resend.com/docs/api-reference/emails/send-email). No SDK, nothing stored.
 *
 * Environment (runtime, never NEXT_PUBLIC_):
 *   RESEND_API_KEY   required. Without it a route answers 503 and the form offers email / WhatsApp instead.
 *   RESEND_FROM      sender on a domain verified in Resend. Default: "Agentiq BD Website <noreply@agentiqbd.com>".
 */

export const DEFAULT_FROM = 'Agentiq BD Website <noreply@agentiqbd.com>';
const MIN_FILL_MS = 3000;

export const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** Per-IP limiter kept in memory: fine for one container, resets on redeploy, which is acceptable for a spam brake. */
export function createRateLimiter(limit: number, windowMs: number) {
  const hits = new Map<string, number[]>();
  return (ip: string) => {
    const now = Date.now();
    const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
    recent.push(now);
    hits.set(ip, recent);
    if (hits.size > 5000) hits.clear();
    return recent.length > limit;
  };
}

/** The VPS proxy sets X-Real-IP to the visitor's address; X-Forwarded-For can be forged by the client, so it is a fallback. */
export const clientIp = (req: Request) =>
  (req.headers.get('x-real-ip') || req.headers.get('x-forwarded-for')?.split(',')[0] || 'unknown').trim();

/** Bots fill every field, including the hidden honeypot, and submit instantly. */
export function looksLikeBot(body: Record<string, unknown>) {
  const startedAt = Number(body.startedAt);
  return (typeof body.hp === 'string' && body.hp.trim() !== '') || (Number.isFinite(startedAt) && Date.now() - startedAt < MIN_FILL_MS);
}

export const inbox = (value: string | undefined, fallback: string) =>
  (value || fallback)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

export type SendResult = 'sent' | 'not_configured' | 'failed';

export async function sendEmail(
  msg: { to: string[]; subject: string; html: string; text: string; replyTo?: string; from?: string },
  tag: string,
): Promise<SendResult> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error(`[${tag}] RESEND_API_KEY is not set; email not sent.`);
    return 'not_configured';
  }
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: msg.from || process.env.RESEND_FROM || DEFAULT_FROM,
        to: msg.to,
        ...(msg.replyTo ? { reply_to: msg.replyTo } : {}),
        subject: msg.subject,
        html: msg.html,
        text: msg.text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error(`[${tag}] Resend error`, res.status, await res.text().catch(() => ''));
      return 'failed';
    }
    return 'sent';
  } catch (err) {
    console.error(`[${tag}] Resend request failed`, err);
    return 'failed';
  }
}

/** Branded wrapper used by every email the site sends. `body` is trusted HTML built with `esc`. */
export function emailShell({ eyebrow, title, body, footer }: { eyebrow: string; title: string; body: string; footer: string }) {
  return `<!doctype html><html><body style="margin:0;background:#f4f4e8;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:15px;line-height:1.5">
<div style="max-width:600px;margin:0 auto;padding:32px 20px">
<div style="background:#ffffff;border-radius:16px;padding:28px">
<p style="margin:0;color:#e84f3d;font-size:12px;letter-spacing:.14em;text-transform:uppercase">${esc(eyebrow)}</p>
<h1 style="margin:8px 0 20px;font-size:22px;color:#0a0a0b">${esc(title)}</h1>
${body}
</div>
<p style="margin:16px 0 0;font-size:12px;color:#8a8a92;text-align:center">${footer}</p>
</div></body></html>`;
}

/** Two-column label / value table; empty values are left out. */
export function rowsTable(rows: [string, string][]) {
  const tr = rows
    .filter(([, v]) => v && v.trim())
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 16px 8px 0;color:#6b6b73;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:8px 0;color:#0a0a0b;white-space:pre-line">${esc(v)}</td></tr>`,
    )
    .join('');
  return `<table style="border-collapse:collapse;width:100%">${tr}</table>`;
}

export const sectionLabel = (s: string) =>
  `<p style="margin:24px 0 6px;color:#6b6b73;font-size:13px;text-transform:uppercase;letter-spacing:.08em">${esc(s)}</p>`;
