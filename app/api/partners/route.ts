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
import { clientIp, createRateLimiter, emailShell, esc, inbox, looksLikeBot, rowsTable, sectionLabel, sendEmail } from '@/lib/server/mail';

/**
 * Partner applications from /partners → email to the team through Resend (helpers and env in lib/server/mail.ts).
 *
 *   PARTNER_INBOX    where applications go (comma-separated for several). Default: site.email.
 *
 * Nothing is stored here. Spam guards: a hidden honeypot field, a minimum fill time and a per-IP rate limit.
 */

export const dynamic = 'force-dynamic';

const rateLimited = createRateLimiter(5, 10 * 60 * 1000);

function emailHtml(a: PartnerApplication) {
  const body =
    rowsTable([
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
    ]) +
    (a.message ? `${sectionLabel('Message')}<p style="margin:0;white-space:pre-line;color:#0a0a0b">${esc(a.message)}</p>` : '') +
    `<p style="margin:28px 0 0;font-size:13px;color:#6b6b73">Reply to this email to answer ${esc(a.name)} directly.</p>`;
  return emailShell({
    eyebrow: 'New partner application',
    title: a.company || a.name,
    body,
    footer: `Sent from the partner form on ${esc(site.url.replace('https://', ''))}/partners`,
  });
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'bad_request' }, { status: 400 });
  }

  // Pretend it worked so bots move on.
  if (looksLikeBot(body)) return NextResponse.json({ ok: true });
  if (rateLimited(clientIp(req))) {
    return NextResponse.json({ ok: false, error: 'rate_limited' }, { status: 429 });
  }

  const a = sanitizeApplication(body.application);
  const errors = validateApplication(a);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, error: 'invalid', fields: errors }, { status: 422 });
  }

  const result = await sendEmail(
    {
      to: inbox(process.env.PARTNER_INBOX, site.email),
      replyTo: a.email,
      subject: applicationSubject(a),
      html: emailHtml(a),
      text: applicationText(a),
    },
    'partners',
  );
  if (result === 'not_configured') return NextResponse.json({ ok: false, error: 'not_configured' }, { status: 503 });
  if (result === 'failed') return NextResponse.json({ ok: false, error: 'send_failed' }, { status: 502 });

  return NextResponse.json({ ok: true });
}
