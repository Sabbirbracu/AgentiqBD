import { NextResponse } from 'next/server';
import { site } from '@/lib/content';
import {
  applicationSubject,
  commission,
  models,
  replyTime,
  applicationText,
  labelOfModel,
  labelOfType,
  sanitizeApplication,
  validateApplication,
  type PartnerApplication,
} from '@/lib/partners';
import { clientIp, createRateLimiter, emailShell, esc, inbox, looksLikeBot, rowsTable, sectionLabel, sendEmail } from '@/lib/server/mail';
import { saveApplication } from '@/lib/server/save-application';

/**
 * Partner applications from /partners. Each one is saved in our dashboard (lib/server/save-application.ts) and sent as
 * two emails through Resend (helpers and env in lib/server/mail.ts):
 *   1. to the team, reply-to = the applicant
 *   2. a confirmation to the applicant, from and reply-to = partners@agentiqbd.com. If only this one fails, the application still counts.
 *
 *   PARTNER_INBOX    where applications go (comma-separated for several). Default: site.email.
 *
 * The application counts when it reached us at least one way, saved or emailed. Spam guards: a hidden honeypot field, a minimum fill time and a per-IP rate limit.
 */

export const dynamic = 'force-dynamic';

const partnersEmail = 'partners@agentiqbd.com';
const partnersFrom = `Agentiq BD Partners <${partnersEmail}>`;

const rateLimited = createRateLimiter(5, 10 * 60 * 1000);

const notSaved = 'This application could not be saved in the dashboard. This email is the only copy.';

function emailHtml(a: PartnerApplication, saveFailed: boolean) {
  const body =
    (saveFailed ? `<p style="margin:0 0 16px;color:#b3261e"><strong>${notSaved}</strong></p>` : '') +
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

const domain = site.url.replace('https://', '');
const firstName = (name: string) => name.trim().split(/\s+/)[0] || 'there';
const nextSteps = [
  `We read your application and reply by email or WhatsApp${replyTime ? ` ${replyTime}` : ''}.`,
  'If it looks like a good fit, we set up a short intro call.',
  'If we both want to go ahead, we email you a private link to your agreement. You read it and sign it online.',
  'After you sign, you get your copy as a PDF and your partner dashboard opens.',
];

/** How the chosen programme pays, or all three when the applicant is not sure yet. */
const earnings = (a: PartnerApplication): [string, string][] =>
  models
    .filter((m) => a.model === 'not-sure' || m.id === a.model)
    .map((m) => [
      m.label,
      m.id === 'referral'
        ? `${commission.firstYear}% of the payments we receive from your client in the first year and ${commission.secondYear}% in the second, after agreed third-party costs. Payable within ${commission.payoutDays} days after each client payment clears. Minimum withdrawal $${commission.minWithdrawal}.`
        : `${m.earnHeadline}. ${m.earnText}`,
    ]);

function confirmationHtml(a: PartnerApplication) {
  const p = (html: string) => `<p style="margin:0 0 16px;color:#0a0a0b">${html}</p>`;
  return emailShell({
    eyebrow: 'Application received',
    title: 'Thank you for applying to partner with us',
    body:
      p(`Hi ${esc(firstName(a.name))},`) +
      p('Your partner application is with our team.') +
      sectionLabel('What happens next') +
      `<ol style="margin:0;padding-left:20px;color:#0a0a0b">${nextSteps.map((t) => `<li style="margin:0 0 6px">${esc(t)}</li>`).join('')}</ol>` +
      sectionLabel('How you earn') +
      rowsTable(earnings(a)) +
      sectionLabel('Want to talk now?') +
      p('Reply to this email, or message us on WhatsApp, which is faster.') +
      `<p style="margin:0"><a href="${esc(whatsappLink)}" style="display:inline-block;background:#cc3b2a;color:#ffffff;text-decoration:none;font-weight:600;padding:13px 24px;border-radius:999px">Continue on WhatsApp</a></p>
<p style="margin:28px 0 0;color:#0a0a0b">The Agentiq BD team<br><a href="${esc(site.url)}/partners" style="color:#e84f3d">${esc(domain)}/partners</a></p>`,
    footer: `You are receiving this because you applied on ${esc(domain)}. Read our <a href="${esc(site.url)}/privacy" style="color:#8a8a92">privacy policy</a>.`,
  });
}

const whatsappLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hi Agentiq BD, I just applied to become a partner.')}`;

const confirmationText = (a: PartnerApplication) =>
  [
    `Hi ${firstName(a.name)},`,
    'Your partner application is with our team.',
    `WHAT HAPPENS NEXT\n${nextSteps.map((t, i) => `${i + 1}. ${t}`).join('\n')}`,
    `HOW YOU EARN\n${earnings(a).map(([k, v]) => `${k}: ${v}`).join('\n')}`,
    `WANT TO TALK NOW?\nReply to this email, or message us on WhatsApp, which is faster: ${whatsappLink}`,
    `The Agentiq BD team\n${site.url}/partners`,
  ].join('\n\n');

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

  const saved = await saveApplication(a);
  const saveFailed = saved === 'failed';

  const emailed = await sendEmail(
    {
      to: inbox(process.env.PARTNER_INBOX, site.email),
      replyTo: a.email,
      subject: applicationSubject(a),
      html: emailHtml(a, saveFailed),
      text: saveFailed ? `${notSaved}\n\n${applicationText(a)}` : applicationText(a),
    },
    'partners',
  );
  if (saved !== 'saved' && emailed !== 'sent') {
    return emailed === 'not_configured'
      ? NextResponse.json({ ok: false, error: 'not_configured' }, { status: 503 })
      : NextResponse.json({ ok: false, error: 'send_failed' }, { status: 502 });
  }

  const confirmation = await sendEmail(
    { to: [a.email], from: partnersFrom, replyTo: partnersEmail, subject: 'We received your partner application · Agentiq BD', html: confirmationHtml(a), text: confirmationText(a) },
    'partners:confirmation',
  );
  return NextResponse.json({ ok: true, confirmation: confirmation === 'sent' });
}
