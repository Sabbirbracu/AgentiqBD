import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, Plus } from 'lucide-react';
import type { ReactNode } from 'react';
import { AuditBookingSection } from '@/components/sections/audit-booking-section';
import { Footer } from '@/components/sections/footer';
import { Navbar } from '@/components/sections/navbar';
import { CtaButtons, Section, emphasize } from '@/components/sections/service-landing';
import { Reveal } from '@/components/ui/reveal';
import { SectionHeading } from '@/components/ui/section-heading';
import { bookAnchor } from '@/lib/audit-booking';
import { audit2027, offerPackage, offers, offersEndLabel, type Offer } from '@/lib/offers';
import { cn } from '@/lib/utils';

const auditCta = { label: 'Book your free 2027 audit', href: `#${bookAnchor}` };

function Badge() {
  return (
    <p className="w-fit rounded-full bg-signal px-4 py-1.5 text-[13px] font-semibold text-paper">2027 offer, open until {offersEndLabel}</p>
  );
}

/** Dark hero shared by the offers hub and every offer page: text on the left, a photo on the right. */
function Hero({ h1, accent, intro, photo, service, children }: { h1: string; accent: string; intro: string; photo: Offer['photo']; service: string; children?: ReactNode }) {
  return (
    <section className="grain relative overflow-hidden bg-ink text-paper">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[760px] rounded-full bg-signal/20 blur-[160px]" />
      <div className="container-x relative grid items-center gap-12 pb-20 pt-32 lg:grid-cols-[1.08fr_1fr] lg:gap-16 lg:pb-24 lg:pt-36">
        <Reveal>
          <Badge />
          <h1 className="display mt-6 text-balance text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.025em] sm:text-[3.4rem] xl:text-[3.9rem]">
            {emphasize(h1, [accent], (part, i) => (
              <span key={i} className="accent-serif text-signal">
                {part}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-paper/70">{intro}</p>
          {children}
          <CtaButtons service={service} primary={auditCta} className="mt-9" />
        </Reveal>
        <Reveal delay={0.1} className="relative aspect-[4/3] overflow-hidden rounded-[28px] border border-white/10">
          <Image src={photo.src} alt={photo.alt} fill priority sizes="(min-width: 1024px) 46vw, 92vw" className="object-cover" />
        </Reveal>
      </div>
    </section>
  );
}

/** One card per industry offer. `except` leaves out the page you are on. */
export function OfferCards({ except, className }: { except?: string; className?: string }) {
  const items = offers.filter((o) => o.slug !== except);
  return (
    <ul className={cn('grid gap-5 md:grid-cols-2 lg:grid-cols-3', className)}>
      {items.map((o) => (
        <li key={o.slug} className="min-w-0">
          <Link
            href={`/offers/${o.slug}`}
            className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-ink/10 bg-paper-50 text-ink transition-colors hover:border-signal/50"
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-ink">
              <Image src={o.photo.src} alt="" fill sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 92vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-7">
              <p className="text-sm font-medium text-signal-700">{o.industry}</p>
              <h3 className="display mt-1.5 text-xl font-semibold">{o.name}</h3>
              <p className="mt-2 flex-1 text-pretty text-[15px] leading-relaxed text-ink/65">{o.short}</p>
              <p className="mt-5 flex items-center justify-between gap-3 text-[15px] font-medium">
                <span className="inline-block first-letter:uppercase">
                  {o.start.price}, {offerPackage(o).timeline}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-signal transition-transform group-hover:translate-x-1" aria-hidden />
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Changes({ offer }: { offer: Offer }) {
  return (
    <Section id="changes">
      <SectionHeading label="The difference" title="What changes in your day" />
      <Reveal delay={0.08}>
        <ul className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
          {offer.changes.map((c) => (
            <li key={c.today} className="grid gap-4 py-7 md:grid-cols-2 md:gap-12">
              <div>
                <p className="text-sm font-medium text-ink/55">Today</p>
                <p className="mt-1.5 text-pretty text-lg leading-relaxed text-ink/65">{c.today}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-signal-700">After</p>
                <p className="mt-1.5 text-pretty text-lg font-medium leading-relaxed">{c.after}</p>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}

function Scope({ offer }: { offer: Offer }) {
  const levels = [
    { title: 'Start small', ...offer.start },
    { title: 'Full scope', ...offer.full },
  ];
  return (
    <Section id="scope" tone="ink">
      <SectionHeading dark label="What you get" title={offer.name}>
        Pick one part to start with, or build the full scope. You approve a fixed scope and quote before any work starts.
      </SectionHeading>
      <ul className="mt-12 grid gap-x-12 gap-y-8 sm:grid-cols-2">
        {offer.parts.map((p) => (
          <li key={p.title} className="flex gap-4">
            <Check className="mt-1 h-5 w-5 shrink-0 text-signal" strokeWidth={3} aria-hidden />
            <div>
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-1 text-pretty leading-relaxed text-paper/65">{p.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {levels.map((l) => (
          <div key={l.title} className="rounded-[24px] border border-white/12 bg-white/[0.04] p-7 sm:p-8">
            <h3 className="text-paper/60">{l.title}</h3>
            <p className="display mt-1 text-3xl font-semibold first-letter:uppercase sm:text-4xl">{l.price}</p>
            <p className="mt-4 text-pretty leading-relaxed text-paper/70">{l.text}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 text-pretty text-paper/60">
        Prices in US dollars. Typical timeline: {offerPackage(offer).timeline}, from the day you approve the scope.
      </p>
      <p className="mt-4 max-w-3xl text-pretty leading-relaxed text-paper/60">{offer.note}</p>
    </Section>
  );
}

function AuditFirst({ offer }: { offer: Offer }) {
  return (
    <Section id="audit" tone="tint">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <SectionHeading label="Start here" title="The audit is free">
          {audit2027.text}
        </SectionHeading>
        <Reveal delay={0.08} className="self-end">
          <h3 className="text-lg font-semibold">For your business, we look at:</h3>
          <ul className="mt-5 space-y-4">
            {offer.audit.map((a) => (
              <li key={a} className="flex gap-3.5 text-pretty text-lg leading-relaxed text-ink/75">
                <Check className="mt-1.5 h-4 w-4 shrink-0 text-signal" strokeWidth={3} aria-hidden />
                {a}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}

function Faq({ offer }: { offer: Offer }) {
  return (
    <Section id="faq" tone="tint">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeading label="FAQ" title="Before you ask" />
        <div className="divide-y divide-ink/10 border-y border-ink/10">
          {offer.faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
                <h3 className="text-lg font-medium">{f.q}</h3>
                <Plus className="mt-1 h-5 w-5 shrink-0 text-ink/40 transition-transform group-open:rotate-45" aria-hidden />
              </summary>
              <p className="mt-3 max-w-2xl text-pretty leading-relaxed text-ink/65">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

/** /offers/[slug]: one industry, one ready-made scope, and the audit form on the same page. */
export function OfferLandingPage({ offer }: { offer: Offer }) {
  return (
    <>
      <Navbar overDark />
      <main>
        <Hero h1={offer.h1} accent={offer.accent} intro={offer.intro} photo={offer.photo} service={offer.name}>
          <p className="mt-6 text-lg font-semibold first-letter:uppercase">
            {offer.start.price}, typically {offerPackage(offer).timeline}
          </p>
        </Hero>
        <Changes offer={offer} />
        <Scope offer={offer} />
        <AuditFirst offer={offer} />
        <AuditBookingSection tone="paper" preset={{ industry: offer.formIndustry, offer: offer.name }} />
        <Faq offer={offer} />
        <Section id="other-offers">
          <SectionHeading label="Other industries" title="More 2027 offers" />
          <OfferCards except={offer.slug} className="mt-12" />
        </Section>
      </main>
      <Footer />
    </>
  );
}

/** /offers: the free audit first, then every industry offer. */
export function OffersHub() {
  return (
    <>
      <Navbar overDark />
      <main>
        <Hero
          h1="Start 2027 with one problem fixed"
          accent="one problem fixed"
          intro={audit2027.text}
          photo={{ src: '/blog/ticking-checklist-in-notebook.jpg', alt: 'Hand ticking boxes on a handwritten checklist in a notebook' }}
          service="the free 2027 AI Business Audit"
        />
        <Section id="industries">
          <SectionHeading label="By industry" title="Pick your kind of business">
            Each offer is a ready-made scope with a starting price, so you can see what you would get before the first call.
          </SectionHeading>
          <OfferCards className="mt-12" />
          <p className="mt-8 text-pretty text-lg text-ink/65">
            Something else? Book the audit anyway. It works for any business, and you can also see{' '}
            <Link href="/packages" className="font-medium text-signal underline-offset-4 hover:underline">
              all packages
            </Link>
            .
          </p>
        </Section>
        <AuditBookingSection tone="tint" preset={{ offer: audit2027.title }} />
      </main>
      <Footer />
    </>
  );
}
