import { CalendarDays, Lock, Mail, MessageCircle, ShieldCheck } from 'lucide-react';
import type { ComponentProps } from 'react';
import { AuditBookingForm } from '@/components/sections/audit-booking-form';
import { Section } from '@/components/sections/service-landing';
import { bookAnchor, privacyPromises } from '@/lib/audit-booking';
import { site } from '@/lib/content';

const whatsapp = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hi Agentiq BD, I have a question about the free AI Business Audit.')}`;

/** Booking form for the free audit, with the privacy promise beside it. On /packages/audit and the 2027 offer pages, at #book. */
export function AuditBookingSection({ tone, preset }: { tone: 'paper' | 'tint'; preset?: ComponentProps<typeof AuditBookingForm>['preset'] }) {
  // Items still waiting for the owner's confirmation (see lib/audit-booking.ts) are not shown yet.
  const promises = privacyPromises.filter((p) => !p.confirm);
  return (
    <Section id={bookAnchor} tone={tone} className="scroll-mt-16">
      <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow text-signal">Book your audit</p>
          <h2 className="display mt-4 text-balance text-[2.5rem] font-semibold leading-[1.02] sm:text-6xl">
            Book your free audit <span className="accent-serif text-signal">in a few minutes.</span>
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-ink/65">
            Five short steps. Tell us about you, the business and what you would like to improve, then pick how you want to
            meet. No cost, no obligation.
          </p>

          <div className="mt-8 rounded-[24px] bg-ink p-6 text-paper">
            <p className="flex items-center gap-2.5 text-[15px] font-semibold">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-signal text-paper">
                <ShieldCheck className="h-[18px] w-[18px]" aria-hidden />
              </span>
              Your business data stays private
            </p>
            <ul className="mt-5 space-y-3.5">
              {promises.map((p) => (
                <li key={p.title} className="flex gap-3">
                  <Lock className="mt-1 h-3.5 w-3.5 shrink-0 text-signal-300" aria-hidden />
                  <div>
                    <p className="text-[15px] font-medium">{p.title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-paper/60">{p.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 rounded-[22px] border border-ink/10 bg-white/60 p-5">
            <p className="text-[15px] font-semibold">Prefer to talk first?</p>
            <ul className="mt-3 space-y-2.5 text-[15px]">
              <li>
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-ink/70 transition-colors hover:text-signal">
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  Ask on WhatsApp
                </a>
              </li>
              <li>
                <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-ink/70 transition-colors hover:text-signal">
                  <CalendarDays className="h-4 w-4" aria-hidden />
                  Book a call
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}?subject=${encodeURIComponent('AI Business Audit question')}`} className="inline-flex items-center gap-2.5 text-ink/70 transition-colors hover:text-signal">
                  <Mail className="h-4 w-4" aria-hidden />
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <AuditBookingForm preset={preset} />
      </div>
    </Section>
  );
}
