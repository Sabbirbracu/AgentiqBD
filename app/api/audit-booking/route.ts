import { NextResponse } from 'next/server';
import {
  bookingGroups,
  bookingSubject,
  bookingText,
  meetingLabel,
  meetingModeFor,
  preferredTimeLabel,
  privacyPromises,
  replyTime,
  sanitizeBooking,
  validateBooking,
  type AuditBooking,
} from '@/lib/audit-booking';
import { site } from '@/lib/content';
import { clientIp, createRateLimiter, emailShell, esc, inbox, looksLikeBot, rowsTable, sectionLabel, sendEmail } from '@/lib/server/mail';

/**
 * Free audit bookings from /packages/audit#book. Two emails through Resend (helpers and env in lib/server/mail.ts):
 *   1. to the team (AUDIT_INBOX, default site.email), reply-to = the visitor
 *   2. a confirmation to the visitor, reply-to = site.email
 * If the team email fails the booking fails (the form offers email / WhatsApp). If only the confirmation fails, the
 * booking still counts and the form says we will reply.
 *
 * Nothing is stored here. Spam guards: a hidden honeypot field, a minimum fill time and a per-IP rate limit.
 */

export const dynamic = 'force-dynamic';

const rateLimited = createRateLimiter(5, 10 * 60 * 1000);
const domain = site.url.replace('https://', '');

function teamHtml(b: AuditBooking) {
  const body =
    bookingGroups(b)
      .map((g) => sectionLabel(g.title) + rowsTable(g.rows))
      .join('') + `<p style="margin:28px 0 0;font-size:13px;color:#6b6b73">Reply to this email to answer ${esc(b.name)} directly. They have been sent an automatic confirmation.</p>`;
  return emailShell({
    eyebrow: `New audit booking · ${meetingModeFor(b) === 'in-person' ? 'in person' : 'online'}`,
    title: b.business || b.name,
    body,
    footer: `Sent from the audit booking form on ${esc(domain)}/packages/audit`,
  });
}

const firstName = (name: string) => name.trim().split(/\s+/)[0] || 'there';

function confirmationSteps(b: AuditBooking) {
  return [
    `We read your answers and reply by email or WhatsApp${replyTime ? ` ${replyTime}` : ''} to confirm the meeting time.`,
    `Discovery call: ${meetingLabel(b)}. We go through how the business runs and where work piles up.`,
    'Within 48 hours after the call, once we have the details we need, you get your top 3 opportunities and a prioritised roadmap.',
  ];
}

function confirmationHtml(b: AuditBooking) {
  const steps = confirmationSteps(b)
    .map(
      (t, i) =>
        `<tr><td style="padding:6px 12px 6px 0;vertical-align:top;color:#e84f3d;font-family:monospace;font-weight:bold">0${i + 1}</td><td style="padding:6px 0;color:#0a0a0b">${esc(t)}</td></tr>`,
    )
    .join('');
  const privacy = privacyPromises
    .filter((p) => !p.confirm)
    .map((p) => `<li style="margin:0 0 4px">${esc(p.title)}</li>`)
    .join('');
  const body = `
<p style="margin:0 0 16px;color:#0a0a0b">Hi ${esc(firstName(b.name))},</p>
<p style="margin:0 0 16px;color:#0a0a0b">Thank you for booking the free 48-Hour AI Business Audit for <strong>${esc(b.business)}</strong>. Your request is with our team.</p>
${sectionLabel('What happens next')}
<table style="border-collapse:collapse;width:100%">${steps}</table>
${sectionLabel('Your booking')}
${rowsTable([
  ['Business', b.business],
  ['Meeting', meetingLabel(b)],
  ['Preferred time', preferredTimeLabel(b)],
  ['Areas to improve', b.focus.join(', ')],
])}
<div style="margin:24px 0 0;padding:16px;border-radius:12px;background:#f4f4e8">
<p style="margin:0 0 8px;font-weight:bold;color:#0a0a0b">Your information stays private</p>
<ul style="margin:0;padding-left:18px;color:#3a3a40;font-size:14px">${privacy}</ul>
</div>
<p style="margin:24px 0 0;color:#0a0a0b">Want to add something, or share examples before the call? Just reply to this email.</p>
<p style="margin:16px 0 0;color:#0a0a0b">The Agentiq BD team<br><a href="${esc(site.url)}" style="color:#e84f3d">${esc(domain)}</a> · WhatsApp +${esc(site.whatsapp)}</p>`;
  return emailShell({
    eyebrow: 'Booking received',
    title: 'Your free AI audit is booked',
    body,
    footer: `You are receiving this because you booked an audit on ${esc(domain)}. Read our <a href="${esc(site.url)}/privacy" style="color:#8a8a92">privacy policy</a>.`,
  });
}

function confirmationText(b: AuditBooking) {
  return [
    `Hi ${firstName(b.name)},`,
    `Thank you for booking the free 48-Hour AI Business Audit for ${b.business}. Your request is with our team.`,
    `WHAT HAPPENS NEXT\n${confirmationSteps(b)
      .map((t, i) => `${i + 1}. ${t}`)
      .join('\n')}`,
    `YOUR BOOKING\nMeeting: ${meetingLabel(b)}\nPreferred time: ${preferredTimeLabel(b)}`,
    `Your information stays private: ${privacyPromises
      .filter((p) => !p.confirm)
      .map((p) => p.title.toLowerCase())
      .join(', ')}.`,
    'Want to add something before the call? Just reply to this email.',
    `The Agentiq BD team\n${site.url}`,
  ].join('\n\n');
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

  const b = sanitizeBooking(body.booking);
  const errors = validateBooking(b);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, error: 'invalid', fields: errors }, { status: 422 });
  }

  const team = await sendEmail(
    {
      to: inbox(process.env.AUDIT_INBOX, site.email),
      replyTo: b.email,
      subject: bookingSubject(b),
      html: teamHtml(b),
      text: bookingText(b),
    },
    'audit-booking',
  );
  if (team === 'not_configured') return NextResponse.json({ ok: false, error: 'not_configured' }, { status: 503 });
  if (team === 'failed') return NextResponse.json({ ok: false, error: 'send_failed' }, { status: 502 });

  const confirmation = await sendEmail(
    {
      to: [b.email],
      replyTo: site.email,
      subject: 'Your free AI audit is booked · Agentiq BD',
      html: confirmationHtml(b),
      text: confirmationText(b),
    },
    'audit-booking:confirmation',
  );

  return NextResponse.json({ ok: true, confirmation: confirmation === 'sent' });
}
