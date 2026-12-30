import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Banknote,
  CalendarDays,
  Check,
  FileSignature,
  Globe2,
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
import { commission, baseExamples, commissionExample, models, partnerFaqs, partnerPath, partnerTypes, payoutMethodText, payoutTimeText, promises, referralRules, steps } from '@/lib/partners';
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd, webPageJsonLd } from '@/lib/seo';
import { cn } from '@/lib/utils';

const description =
  `Refer a client to Agentiq BD and earn ${commission.firstYear}% of their payments in year one and ${commission.secondYear}% in year two, or sell our AI and software work under your own brand.`;

export const metadata: Metadata = {
  title: 'Partner Program: AI Referral & White-Label',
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
const usd = (n: number) => `$${n.toLocaleString('en-US')}`;
const promiseIcons: LucideIcon[] = [UserRound, FileSignature, ShieldCheck, CalendarDays, BadgeCheck, Wrench];

/** Hero example: what one client is worth to a partner. The amounts are calculated from the commission policy. */
const heroClient = 40000;
const heroYears = [
  { when: 'In the first year', rate: commission.firstYear },
  { when: 'In the second year', rate: commission.secondYear },
].map((y) => ({ ...y, earned: (heroClient * y.rate) / 100 }));

/** Three framed photos hung like a gallery wall: one high, one in the middle, one low. Positions are % of the wall. */
const heroFrames = [
  { photo: photos.handshake, caption: 'You introduce a client', place: 'left-[8%] top-0 h-[48.5%] w-[49.5%]', crop: 'object-[45%_50%]' },
  { photo: photos.twoScreens, caption: 'We build it', place: 'left-[60.5%] top-[20%] h-[62%] w-[39.5%]', crop: 'object-[38%_50%]' },
  { photo: photos.watchingPresentation, caption: 'Your client sees it working', place: 'left-0 top-[51.5%] h-[48.5%] w-[57.5%]', crop: 'object-[80%_50%]' },
];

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
      <Navbar overBrand />
      <main>
        {/* ── Hero ─────────────────────────────────────────────── */}
        <section className="bg-signal-600 pb-16 pt-28 text-paper sm:pb-20 sm:pt-32">
          <div className="container-x grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] lg:gap-10 xl:gap-16">
            <div>
              {/* One sentence per line; the sizes are set so neither line breaks from 640px up */}
              <h1 className="display text-balance text-[36px] font-semibold leading-[1.12] sm:text-[46px] lg:text-[36px] xl:text-[46px]">
                <span className="block">Your clients want AI.</span> <span className="block">We help you deliver it.</span>
              </h1>
              <p className="mt-5 max-w-[32em] text-pretty text-[18px] leading-[1.55] sm:text-[20px]">
                Bring us a client who pays {usd(heroClient)} a year for AI or custom software, and this is what you earn:
              </p>

              <dl className="mt-7 grid grid-cols-2 gap-x-5 sm:max-w-[540px] sm:gap-x-10">
                {heroYears.map((y) => (
                  <div key={y.when} className="flex flex-col border-t-2 border-paper pt-4">
                    <dt className="text-[16px] font-semibold sm:text-[18px]">{y.when}</dt>
                    <dd className="mt-1">
                      <span className="display block text-[44px] font-semibold leading-[1.1] sm:text-[72px] lg:text-[60px] xl:text-[76px]">{usd(y.earned)}</span>
                      <span className="mt-1 block text-[16px] sm:text-[18px]">
                        {y.rate}% of {usd(heroClient)}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#apply" className="inline-flex h-[52px] items-center justify-center whitespace-nowrap rounded-full bg-paper px-8 text-[16.5px] font-semibold text-ink transition-colors hover:bg-ink hover:text-paper lg:px-6 xl:px-8">
                  Apply to partner
                </a>
                <a href="#models" className="inline-flex h-[52px] items-center justify-center whitespace-nowrap rounded-full border border-paper/70 px-7 text-[16.5px] font-semibold text-paper transition-colors hover:border-paper hover:bg-ink/15 lg:px-5 xl:px-7">
                  Compare the 3 programmes
                </a>
              </div>
              <p className="mt-5 max-w-[36em] text-pretty text-[15px] leading-relaxed">
                Free to join. Paid within {commission.payoutDays} days after each client payment clears, and calculated after any third-party costs agreed in writing.
              </p>
            </div>

            <ul className="relative mx-auto aspect-[1/0.95] w-full max-w-[580px]">
              {heroFrames.map((f) => (
                <li key={f.caption} className={cn('absolute flex flex-col bg-paper p-2 shadow-[0_18px_36px_-14px_rgba(60,12,6,0.55)] sm:p-2.5', f.place)}>
                  <div className="relative min-h-0 flex-1 overflow-hidden">
                    <Image src={f.photo.src} alt={f.photo.alt} fill priority sizes="(min-width: 1024px) 340px, 55vw" className={cn('object-cover', f.crop)} />
                  </div>
                  <p className="pt-2 text-[13px] font-semibold leading-tight text-ink sm:pt-2.5 sm:text-[15px]">{f.caption}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Three ways to partner ────────────────────────────── */}
        <section id="models" className="scroll-mt-20 bg-paper-200/60 py-20 text-ink sm:py-28">
          <div className="container-x">
            <SectionHeading align="center" className="mx-auto" label="Three programmes" title={<>Choose how you want <span className="accent-serif text-signal">to earn.</span></>}>
              Refer clients, work alongside us, or sell under your own name. You can use a different programme for each client.
            </SectionHeading>

            <ul className="mt-14 grid gap-5 lg:grid-cols-3">
              {models.map((m, i) => {
                const featured = m.id === 'referral';
                return (
                  <Reveal as="li" key={m.id} delay={i * 0.08}>
                    <article
                      className={cn(
                        'relative flex h-full flex-col rounded-[28px] border p-7 sm:p-8',
                        featured ? 'border-ink bg-ink text-paper shadow-[0_40px_80px_-40px_rgba(10,10,11,0.6)]' : 'border-ink/10 bg-white',
                      )}
                    >
                      {featured && (
                        <span className="absolute -top-3 right-7 rounded-full bg-signal px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-paper">Easiest start</span>
                      )}
                      <p className={cn('font-mono text-sm', featured ? 'text-signal-300' : 'text-signal')}>0{i + 1}</p>
                      <h3 className="display mt-3 text-3xl font-semibold">{m.label}</h3>
                      <p className={cn('mt-1 text-lg', featured ? 'text-paper/65' : 'text-ink/60')}>{m.tagline}</p>

                      <div className={cn('mt-6 rounded-2xl p-5', featured ? 'bg-signal text-paper' : 'bg-signal/10')}>
                        <p className={cn('text-sm', featured ? 'text-paper/85' : 'text-ink/60')}>You earn</p>
                        <p className="display mt-1 text-2xl font-semibold">{m.earnHeadline}</p>
                        <p className={cn('mt-1 text-[15px]', featured ? 'text-paper/90' : 'text-ink/65')}>{m.earnText}</p>
                      </div>

                      <RelationshipDiagram model={m.id} dark={featured} />

                      <dl className={cn('mt-6 space-y-4 border-t pt-6', featured ? 'border-white/10' : 'border-ink/10')}>
                        {[
                          ['Your client talks to', m.clientTalksTo],
                          ['The client pays', m.clientPays],
                          ['You get paid', m.youGetPaid],
                          ['You do', m.youDo],
                          ['We do', m.weDo],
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

        {/* ── Referral commission ──────────────────────────────── */}
        <section id="commission" className="grain relative scroll-mt-16 overflow-hidden bg-ink py-20 text-paper sm:py-28">
          <div className="container-x relative">
            <SectionHeading dark label="Referral commission" title={<>One introduction, <span className="accent-serif text-signal">two years of earnings.</span></>}>
              Every project your client does with us counts for 24 months, not only the first one.
            </SectionHeading>

            <ol className="mt-14 grid gap-4 lg:grid-cols-[1.4fr_1fr_0.8fr]">
              {[
                { period: 'Year 1', big: `${commission.firstYear}%`, text: 'Of eligible client payments we receive in the first 12 months.', cls: 'bg-signal' },
                { period: 'Year 2', big: `${commission.secondYear}%`, text: 'Of eligible payments from the same client in months 13 to 24.', cls: 'border border-white/15 bg-white/[0.08]' },
                { period: 'After 2 years', big: 'Ends', text: 'For that client only. Each new client starts again at year 1.', cls: 'border border-dashed border-white/20' },
              ].map((c) => (
                <li key={c.period} className={cn('rounded-[24px] p-6 sm:p-8', c.cls)}>
                  <p className="font-medium">{c.period}</p>
                  <p className="display mt-4 text-5xl font-semibold sm:text-6xl">{c.big}</p>
                  <p className="mt-4 text-pretty leading-relaxed text-paper/85">{c.text}</p>
                </li>
              ))}
            </ol>

            <div className="mt-16">
              <h3 className="display text-3xl font-semibold">How one project is calculated</h3>
              <p className="mt-3 max-w-2xl text-pretty leading-relaxed text-paper/70">
                Only third-party costs agreed in writing before the project begins are taken out. Taxes are never deducted.
              </p>
              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {baseExamples.map((e) => (
                  <div key={e.title} className="flex flex-col rounded-[24px] border border-white/15 p-6 sm:p-8">
                    <h4 className="text-lg font-semibold">{e.title}</h4>
                    <dl className="mt-5 flex flex-1 flex-col text-[15px]">
                      {[
                        ['Client pays', usd(e.payment)],
                        ...(e.costs.length ? e.costs.map((c) => [c.label, `−${usd(c.amount)}`]) : [['Third-party costs', usd(0)]]),
                        ['Commission is based on', usd(e.base)],
                      ].map(([k, v]) => (
                        <div key={k} className="flex justify-between gap-4 border-b border-white/10 py-3">
                          <dt className="text-paper/70">{k}</dt>
                          <dd className="font-medium tabular-nums">{v}</dd>
                        </div>
                      ))}
                      <div className="mt-auto flex items-baseline justify-between gap-4 pt-5">
                        <dt className="font-semibold">You earn {commission.firstYear}%</dt>
                        <dd className="display text-3xl font-semibold tabular-nums text-signal-300">{usd(e.earned)}</dd>
                      </div>
                    </dl>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-16 grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
              <div>
                <h3 className="display text-3xl font-semibold">One client over two years</h3>
                <table className="mt-6 w-full border-collapse text-left text-[15px]">
                  <thead className="text-sm text-paper/60">
                    <tr className="border-b border-white/15">
                      <th scope="col" className="py-3 pr-3 font-medium">Project</th>
                      <th scope="col" className="px-2 py-3 text-right font-medium">Paid</th>
                      <th scope="col" className="px-2 py-3 text-right font-medium">Rate</th>
                      <th scope="col" className="py-3 pl-2 text-right font-medium">You earn</th>
                    </tr>
                  </thead>
                  <tbody>
                    {commissionExample.map((r) => (
                      <tr key={r.when} className="border-b border-white/10">
                        <td className="py-4 pr-3">
                          <span className="block font-medium">{r.project}</span>
                          <span className="text-sm text-paper/60">{r.when}</span>
                        </td>
                        <td className="px-2 py-4 text-right tabular-nums">{usd(r.fee)}</td>
                        <td className="px-2 py-4 text-right tabular-nums">{r.rate}%</td>
                        <td className="py-4 pl-2 text-right font-semibold tabular-nums">{usd(r.earned)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <th scope="row" colSpan={3} className="py-5 pr-3 text-lg font-semibold">Your total from one introduction</th>
                      <td className="display py-5 pl-2 text-right text-3xl font-semibold tabular-nums text-signal-300">{usd(commissionExample.reduce((n, r) => n + r.earned, 0))}</td>
                    </tr>
                  </tfoot>
                </table>
                <p className="mt-2 text-sm text-paper/60">Example with no third-party costs. It shows the calculation, not a forecast of earnings.</p>
              </div>
              <dl className="space-y-7 self-start rounded-[24px] border border-white/15 p-6 sm:p-8">
                {[
                  { icon: CalendarDays, title: 'When you are paid', text: payoutTimeText },
                  { icon: Banknote, title: 'How you are paid', text: payoutMethodText },
                  { icon: FileSignature, title: 'What protects you', text: 'A signed referral agreement, and written confirmation that the client is registered to you.' },
                ].map(({ icon: Icon, title, text }) => (
                  <div key={title}>
                    <dt className="flex items-center gap-3 text-lg font-semibold">
                      <Icon className="h-5 w-5 text-signal-300" aria-hidden />
                      {title}
                    </dt>
                    <dd className="mt-2 text-pretty leading-relaxed text-paper/70">{text}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-16 border-t border-white/15 pt-10">
              <h3 className="display text-3xl font-semibold">The rules, in plain words</h3>
              <dl className="mt-8 grid gap-x-12 gap-y-8 sm:grid-cols-2">
                {referralRules.map((r) => (
                  <div key={r.title}>
                    <dt className="font-semibold">{r.title}</dt>
                    <dd className="mt-1.5 text-pretty leading-relaxed text-paper/70">{r.text}</dd>
                  </div>
                ))}
              </dl>
              <ApplyAsButton detail={{ model: 'referral', type: 'referral' }} className="group mt-10 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-signal px-7 text-[15px] font-medium text-paper transition-colors hover:bg-signal-600">
                Become a referral partner
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </ApplyAsButton>
            </div>
          </div>
        </section>

        {/* ── Each programme, step by step ─────────────────────── */}
        <section id="process" className="scroll-mt-16 bg-paper py-20 text-ink sm:py-28">
          <div className="container-x">
            <SectionHeading label="Step by step" title={<>From first message <span className="accent-serif text-signal">to payment.</span></>}>
              What happens in each programme, in order, including who pays whom.
            </SectionHeading>
            <div className="mt-14">
              {models.map((m) => (
                <article key={m.id} className="grid gap-8 border-t border-ink/15 py-12 lg:grid-cols-[0.7fr_1.6fr] lg:gap-16">
                  <div className="lg:sticky lg:top-28 lg:self-start">
                    <h3 className="display text-4xl font-semibold">{m.label}</h3>
                    <p className="mt-2 text-lg text-ink/65">{m.tagline}</p>
                    <ApplyAsButton detail={{ model: m.id }} className="group mt-6 inline-flex items-center gap-2 text-[15px] font-medium transition-colors hover:text-signal">
                      Apply for this programme
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </ApplyAsButton>
                  </div>
                  <ol className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
                    {m.steps.map((st, i) => (
                      <li key={st.title} className="flex gap-4">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-sm font-semibold text-paper">{i + 1}</span>
                        <div>
                          <p className="pt-1 text-lg font-semibold leading-snug">{st.title}</p>
                          <p className="mt-1.5 text-pretty leading-relaxed text-ink/65">{st.text}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── Who it's for ─────────────────────────────────────── */}
        <section className="bg-paper-200/60 py-20 text-ink sm:py-28">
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
            <SectionHeading label="Getting started" title={<>Four steps to <span className="accent-serif text-signal">your first client.</span></>} />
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
                  Know a business that needs AI <span className="accent-serif text-signal">right now?</span>
                </h2>
                <p className="mx-auto mt-5 max-w-xl text-pretty text-lg text-paper/65">Apply today and tell us about them. You will see the agreement before you introduce anyone.</p>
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
