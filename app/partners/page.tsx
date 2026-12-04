import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  Check,
  FileSignature,
  Globe2,
  Handshake,
  Mail,
  MessageCircle,
  Plus,
  ShieldCheck,
  UserRound,
  Users,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { Navbar } from '@/components/sections/navbar';
import { Footer } from '@/components/sections/footer';
import { ApplyAsButton, PartnerApply } from '@/components/sections/partner-apply';
import { JsonLd } from '@/components/seo/json-ld';
import { Reveal } from '@/components/ui/reveal';
import { SectionHeading } from '@/components/ui/section-heading';
import { photos } from '@/lib/blog/photos';
import { coreServices, site } from '@/lib/content';
import { models, partnerFaqs, partnerPath, partnerTypes, promises, steps } from '@/lib/partners';
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd, webPageJsonLd } from '@/lib/seo';
import { cn } from '@/lib/utils';

const description =
  'Become an Agentiq BD partner. Agencies, consultants and technology companies can refer, co-deliver or white-label AI agents, automation and custom software for their clients.';

export const metadata: Metadata = {
  title: 'Become a Partner: AI Development for Agencies',
  description,
  alternates: { canonical: partnerPath },
  openGraph: {
    title: 'Become a Partner · Agentiq BD',
    description,
    url: absoluteUrl(partnerPath),
    type: 'website',
    images: [{ url: '/menu/more-partner.jpg', width: 1280, height: 720, alt: 'Let’s build together: the Agentiq BD partner programme' }],
  },
};

const whatsapp = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hi Agentiq BD, I have a question about becoming a partner.')}`;
const promiseIcons: LucideIcon[] = [UserRound, FileSignature, ShieldCheck, CalendarDays, BadgeCheck, Wrench];

export default function PartnersPage() {
  const showcase = partnerTypes.filter((t) => t.photo);

  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({ name: 'Become an Agentiq BD partner', description, path: partnerPath }),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Become a partner', path: partnerPath },
          ]),
          faqJsonLd(partnerFaqs),
        ]}
      />
      <Navbar overDark />
      <main>
        {/* ── Hero ─────────────────────────────────────────────── */}
        <section className="grain relative overflow-hidden bg-ink pb-20 pt-32 text-paper sm:pb-28 sm:pt-40">
          <div className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-signal/15 blur-[140px]" />
          <div className="pointer-events-none absolute -right-20 bottom-0 h-[360px] w-[360px] rounded-full bg-signal/10 blur-[120px]" />
          <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            <div>
              <Reveal>
                <p className="eyebrow inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-signal-300">
                  <Handshake className="h-3.5 w-3.5" />
                  Partner programme
                </p>
              </Reveal>
              <Reveal delay={0.06}>
                <h1 className="display mt-6 text-balance text-5xl font-semibold leading-[1.02] sm:text-7xl">
                  Your clients want AI. <span className="accent-serif text-signal">We help you deliver it.</span>
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-6 max-w-xl text-pretty text-xl leading-relaxed text-paper/65">
                  Partner with an AI engineering team in Dhaka. Refer a client, deliver a project together, or sell AI agents,
                  automation and custom software under your own brand.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <a href="#apply" className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-signal px-7 text-[15px] font-medium text-paper transition-colors hover:bg-signal-600">
                    Apply to partner
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                  <a href="#models" className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-6 text-[15px] font-medium text-paper transition-colors hover:border-white/60 hover:bg-white/5">
                    See how it works
                    <ArrowDown className="h-4 w-4" />
                  </a>
                </div>
              </Reveal>
              <Reveal delay={0.24}>
                <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-[15px] text-paper/70">
                  {['No fee to join', 'Terms agreed per project', 'Partners anywhere in the world'].map((t) => (
                    <li key={t} className="inline-flex items-center gap-2">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-signal/20 text-signal-300">
                        <Check className="h-3 w-3" />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            {/* Photo collage */}
            <Reveal delay={0.1} className="relative mx-auto w-full max-w-[560px] pb-14 lg:pb-0">
              <div className="relative aspect-[4/3.4] overflow-hidden rounded-[28px] border border-white/10">
                <Image src={photos.handshake.src} alt={photos.handshake.alt} fill priority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-2 -left-4 w-[52%] overflow-hidden rounded-[22px] border-4 border-ink shadow-2xl sm:-left-10 lg:-bottom-10">
                <div className="relative aspect-[4/3]">
                  <Image src={photos.watchingPresentation.src} alt={photos.watchingPresentation.alt} fill sizes="300px" className="object-cover" />
                </div>
              </div>
              <div className="absolute right-3 top-5 flex items-center gap-2.5 rounded-2xl border border-white/15 bg-ink/80 px-4 py-3 shadow-xl backdrop-blur sm:-right-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-signal text-paper">
                  <ShieldCheck className="h-[18px] w-[18px]" />
                </span>
                <div>
                  <p className="text-sm font-semibold">You keep the client</p>
                  <p className="text-xs text-paper/55">Your relationship, your brand</p>
                </div>
              </div>
              <div className="absolute -bottom-2 right-2 flex items-center gap-2.5 rounded-2xl border border-white/15 bg-paper px-4 py-3 text-ink shadow-xl sm:right-6 lg:bottom-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink text-paper">
                  <Wrench className="h-[18px] w-[18px]" />
                </span>
                <div>
                  <p className="text-sm font-semibold">We build it</p>
                  <p className="text-xs text-ink/55">Engineers on every call</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── Who it's for ─────────────────────────────────────── */}
        <section className="bg-paper py-20 text-ink sm:py-28">
          <div className="container-x">
            <SectionHeading label="Who it’s for" title={<>Built for people who <span className="accent-serif text-signal">already have the clients.</span></>}>
              You bring the relationship and the business problem. We bring the engineers who turn it into a working system.
            </SectionHeading>

            <ul className="mt-14 grid gap-5 sm:grid-cols-2">
              {showcase.map((t, i) => (
                <Reveal as="li" key={t.id} delay={(i % 2) * 0.08}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-ink/10 bg-white transition-shadow hover:shadow-[0_30px_60px_-30px_rgba(10,10,11,0.3)]">
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <Image src={t.photo!.src} alt={t.photo!.alt} fill sizes="(min-width: 640px) 600px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                      <span className="absolute left-4 top-4 rounded-full bg-paper/95 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-ink">{t.label}</span>
                    </div>
                    <div className="flex flex-1 flex-col p-6 sm:p-8">
                      <h3 className="display text-2xl font-semibold sm:text-[1.75rem]">{t.title}</h3>
                      <p className="mt-3 text-pretty leading-relaxed text-ink/65">{t.text}</p>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {t.fit.map((f) => (
                          <li key={f} className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-paper px-3 py-1.5 text-sm text-ink/70">
                            <Check className="h-3.5 w-3.5 text-signal" />
                            {f}
                          </li>
                        ))}
                      </ul>
                      <ApplyAsButton
                        detail={{ type: t.id }}
                        className="mt-auto inline-flex items-center gap-2 self-start pt-7 text-[15px] font-medium text-ink transition-colors hover:text-signal"
                      >
                        Apply as {t.label.toLowerCase()}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </ApplyAsButton>
                    </div>
                  </article>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Three ways to partner ────────────────────────────── */}
        <section id="models" className="scroll-mt-20 bg-paper-200/60 py-20 text-ink sm:py-28">
          <div className="container-x">
            <SectionHeading align="center" className="mx-auto" label="Three ways to work together" title={<>Pick the model that <span className="accent-serif text-signal">fits your business.</span></>}>
              Start with one and switch later. Every project gets its own written terms.
            </SectionHeading>

            <ul className="mt-14 grid gap-5 lg:grid-cols-3">
              {models.map((m, i) => {
                const featured = m.id === 'white-label';
                return (
                  <Reveal as="li" key={m.id} delay={i * 0.08}>
                    <article
                      className={cn(
                        'relative flex h-full flex-col rounded-[28px] border p-7 sm:p-8',
                        featured ? 'border-ink bg-ink text-paper shadow-[0_40px_80px_-40px_rgba(10,10,11,0.6)]' : 'border-ink/10 bg-white',
                      )}
                    >
                      {featured && (
                        <span className="absolute -top-3 right-7 rounded-full bg-signal px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-paper">Your brand</span>
                      )}
                      <p className={cn('font-mono text-sm', featured ? 'text-signal-300' : 'text-signal')}>0{i + 1}</p>
                      <h3 className="display mt-3 text-3xl font-semibold">{m.label}</h3>
                      <p className={cn('mt-1 text-lg', featured ? 'text-paper/65' : 'text-ink/60')}>{m.tagline}</p>

                      <RelationshipDiagram model={m.id} dark={featured} />

                      <dl className={cn('mt-6 space-y-4 border-t pt-6', featured ? 'border-white/10' : 'border-ink/10')}>
                        {[
                          ['Your client talks to', m.clientTalksTo],
                          ['You', m.youDo],
                          ['We', m.weDo],
                        ].map(([k, v]) => (
                          <div key={k}>
                            <dt className={cn('eyebrow', featured ? 'text-paper/45' : 'text-ink/45')}>{k}</dt>
                            <dd className="mt-1 font-medium">{v}</dd>
                          </div>
                        ))}
                      </dl>
                      <p className={cn('mt-6 text-pretty text-[15px] leading-relaxed', featured ? 'text-paper/60' : 'text-ink/60')}>
                        <span className="font-semibold">Best when:</span> {m.bestFor.charAt(0).toLowerCase() + m.bestFor.slice(1)}
                      </p>
                      <ApplyAsButton
                        detail={{ model: m.id }}
                        className={cn(
                          'group mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium transition-colors',
                          featured ? 'bg-signal text-paper hover:bg-signal-600' : 'border border-ink/15 text-ink hover:border-ink hover:bg-ink hover:text-paper',
                        )}
                      >
                        Choose {m.label.toLowerCase()}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </ApplyAsButton>
                    </article>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </section>

        {/* ── What you can sell ────────────────────────────────── */}
        <section className="grain relative overflow-hidden bg-ink py-20 text-paper sm:py-28">
          <div className="container-x relative">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <SectionHeading dark label="What you can offer your clients" title={<>Nine services, <span className="accent-serif text-signal">one engineering team.</span></>}>
                Everything below can be referred, delivered together or sold under your brand.
              </SectionHeading>
              <Link href="/services" className="inline-flex shrink-0 items-center gap-2 text-[15px] font-medium text-paper/75 transition-colors hover:text-signal-300">
                All services
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {coreServices.map((s, i) => (
                <Reveal as="li" key={s.id} delay={(i % 3) * 0.06}>
                  <Link href={`/services/${s.id}`} className="group block overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.03] transition-colors hover:border-white/25">
                    <div className="relative aspect-video overflow-hidden">
                      <Image src={`/menu/services-${s.id}.jpg`} alt={`${s.title}: preview`} fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                    </div>
                    <div className="flex items-start justify-between gap-3 p-5">
                      <div>
                        <p className="font-semibold">{s.title}</p>
                        <p className="mt-1 text-sm text-paper/55">{s.short}</p>
                      </div>
                      <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-paper/40 transition-colors group-hover:text-signal-300" />
                    </div>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* ── What you can count on ────────────────────────────── */}
        <section className="bg-paper py-20 text-ink sm:py-28">
          <div className="container-x grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal className="relative order-2 lg:order-1">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[28px]">
                <Image src={photos.taskBoard.src} alt={photos.taskBoard.alt} fill sizes="(min-width: 1024px) 500px, 100vw" className="object-cover" />
              </div>
              <div className="absolute -right-3 bottom-8 max-w-[260px] rounded-2xl bg-ink p-5 text-paper shadow-2xl sm:-right-8">
                <Users className="h-5 w-5 text-signal-300" />
                <p className="mt-3 font-semibold leading-snug">“You will talk to the engineer who would build it.”</p>
                <p className="mt-2 text-xs text-paper/55">How every partner project starts</p>
              </div>
            </Reveal>
            <div className="order-1 lg:order-2">
              <SectionHeading label="What you can count on" title={<>A partner that <span className="accent-serif text-signal">protects your name.</span></>}>
                Your reputation is on the line when you recommend us. This is how we look after it.
              </SectionHeading>
              <ul className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
                {promises.map((p, i) => {
                  const Icon = promiseIcons[i % promiseIcons.length];
                  return (
                    <Reveal as="li" key={p.title} delay={(i % 2) * 0.06} className="flex gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-signal/10 text-signal">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-semibold">{p.title}</p>
                        <p className="mt-1 text-[15px] leading-relaxed text-ink/60">{p.text}</p>
                      </div>
                    </Reveal>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* ── How it works ─────────────────────────────────────── */}
        <section id="how" className="scroll-mt-20 bg-paper-200/60 py-20 text-ink sm:py-28">
          <div className="container-x">
            <SectionHeading label="How it works" title={<>From application to <span className="accent-serif text-signal">first project.</span></>} />
            <ol className="relative mt-14 grid gap-5 md:grid-cols-4">
              <div aria-hidden className="absolute left-0 right-0 top-[27px] hidden h-px bg-gradient-to-r from-signal via-ink/20 to-ink/10 md:block" />
              {steps.map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 0.08} className="relative">
                  <span className={cn('relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-4 border-paper-200 font-mono text-lg font-semibold', i === 0 ? 'bg-signal text-paper' : 'bg-ink text-paper')}>
                    {i + 1}
                  </span>
                  <h3 className="display mt-5 text-2xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-pretty leading-relaxed text-ink/60">{s.text}</p>
                </Reveal>
              ))}
            </ol>
            <div className="mt-14 grid grid-cols-3 gap-3 sm:gap-5">
              {[photos.videoCall, photos.contractSigning, photos.testingTeam].map((p, i) => (
                <Reveal key={p.src} delay={i * 0.06} className="relative aspect-[4/3] overflow-hidden rounded-2xl sm:rounded-[24px]">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 400px, 33vw" className="object-cover" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── Apply ────────────────────────────────────────────── */}
        <section id="apply" className="scroll-mt-16 bg-paper py-20 text-ink sm:py-28">
          <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="eyebrow text-signal">Apply</p>
              <h2 className="display mt-4 text-balance text-[2.5rem] font-semibold leading-[1.02] sm:text-6xl">
                Let’s build <span className="accent-serif text-signal">together.</span>
              </h2>
              <p className="mt-5 text-pretty text-lg leading-relaxed text-ink/65">
                Four short steps, about three minutes. No fee, no commitment. We read every application.
              </p>
              <div className="relative mt-8 hidden aspect-[16/10] overflow-hidden rounded-[24px] lg:block">
                <Image src={photos.reviewingScreen.src} alt={photos.reviewingScreen.alt} fill sizes="460px" className="object-cover" />
              </div>
              <div className="mt-8 rounded-[22px] border border-ink/10 bg-paper-200/50 p-5">
                <p className="text-[15px] font-semibold">Prefer to talk first?</p>
                <ul className="mt-3 space-y-2.5 text-[15px]">
                  <li>
                    <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-ink/70 transition-colors hover:text-signal">
                      <MessageCircle className="h-4 w-4" />
                      Ask on WhatsApp
                    </a>
                  </li>
                  <li>
                    <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-ink/70 transition-colors hover:text-signal">
                      <CalendarDays className="h-4 w-4" />
                      Book a call
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${site.email}?subject=${encodeURIComponent('Partnership question')}`} className="inline-flex items-center gap-2.5 text-ink/70 transition-colors hover:text-signal">
                      <Mail className="h-4 w-4" />
                      {site.email}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <PartnerApply />
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────── */}
        <section className="bg-paper-200/60 py-20 text-ink sm:py-28">
          <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <SectionHeading label="Partner FAQ" title={<>Questions partners <span className="accent-serif text-signal">ask first.</span></>} />
              <div className="mt-8 flex items-center gap-3 text-ink/60">
                <Globe2 className="h-5 w-5 text-signal" />
                Based in Dhaka, working in English across time zones.
              </div>
            </div>
            <div className="divide-y divide-ink/10 border-y border-ink/10">
              {partnerFaqs.map((f) => (
                <details key={f.q} className="group py-1">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-lg font-semibold marker:hidden [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/15 transition-transform group-open:rotate-45">
                      <Plus className="h-4 w-4" />
                    </span>
                  </summary>
                  <p className="pb-6 pr-12 text-pretty leading-relaxed text-ink/65">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── Closing CTA ──────────────────────────────────────── */}
        <section className="bg-paper pb-24 pt-4 sm:pb-32">
          <div className="container-x">
            <div className="grain relative overflow-hidden rounded-[32px] bg-ink px-6 py-14 text-center text-paper sm:px-12 sm:py-20">
              <div className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-signal/20 blur-[120px]" />
              <div className="relative">
                <h2 className="display mx-auto max-w-3xl text-balance text-4xl font-semibold leading-[1.05] sm:text-6xl">
                  Have a client asking for AI <span className="accent-serif text-signal">right now?</span>
                </h2>
                <p className="mx-auto mt-5 max-w-xl text-pretty text-lg text-paper/65">Apply today and bring that request to the intro call. We will scope it with you.</p>
                <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                  <a href="#apply" className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-signal px-7 text-[15px] font-medium text-paper transition-colors hover:bg-signal-600">
                    Apply to partner
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-6 text-[15px] font-medium text-paper transition-colors hover:border-white/60 hover:bg-white/5">
                    <MessageCircle className="h-4 w-4" />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

/** Who talks to whom in each model: You, your client and Agentiq BD. */
function RelationshipDiagram({ model, dark }: { model: 'referral' | 'co-delivery' | 'white-label'; dark?: boolean }) {
  const node = (label: string, tone: 'client' | 'you' | 'us', muted?: boolean) => (
    <span
      className={cn(
        'inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-full px-3 text-[13px] font-semibold',
        tone === 'client' && (dark ? 'bg-paper text-ink' : 'bg-ink text-paper'),
        tone === 'you' && 'bg-signal text-paper',
        tone === 'us' && (dark ? 'border border-white/25 text-paper' : 'border border-ink/20 text-ink'),
        muted && 'opacity-50',
      )}
    >
      {label}
    </span>
  );
  const line = (dashed?: boolean) => (
    <span aria-hidden className={cn('h-px min-w-[10px] flex-1', dashed ? 'border-t border-dashed' : 'border-t', dark ? 'border-white/30' : 'border-ink/25')} />
  );
  const caption = {
    referral: 'You introduce. The client works with us.',
    'co-delivery': 'Everyone in the same room.',
    'white-label': 'We stay behind your brand.',
  }[model];

  return (
    <figure className={cn('mt-6 rounded-2xl p-4', dark ? 'bg-white/[0.05]' : 'bg-paper')}>
      <div className="flex items-center gap-2">
        {model === 'referral' && (
          <>
            {node('You', 'you')}
            {line(true)}
            {node('Client', 'client')}
            {line()}
            {node('Agentiq BD', 'us')}
          </>
        )}
        {model === 'co-delivery' && (
          <>
            {node('You', 'you')}
            {line()}
            {node('Client', 'client')}
            {line()}
            {node('Agentiq BD', 'us')}
          </>
        )}
        {model === 'white-label' && (
          <>
            {node('Client', 'client')}
            {line()}
            {node('You', 'you')}
            {line(true)}
            {node('Agentiq BD', 'us', true)}
          </>
        )}
      </div>
      <figcaption className={cn('mt-3 text-xs', dark ? 'text-paper/50' : 'text-ink/50')}>{caption}</figcaption>
    </figure>
  );
}
