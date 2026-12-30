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
import { ProgrammeStack } from '@/components/sections/programme-stack';
import { JsonLd } from '@/components/seo/json-ld';
import { Reveal } from '@/components/ui/reveal';
import { SectionHeading } from '@/components/ui/section-heading';
import { photos } from '@/lib/blog/photos';
import { coreServices, site } from '@/lib/content';
import { commission, commissionExample, models, partnerFaqs, partnerPath, partnerTypes, payoutMethodText, projectExample, promises, referralRules } from '@/lib/partners';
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
/** The six services shown to partners, in this order (owner's choice). The rest are one click away on /services. */
const offered = ['ai-agents', 'chatbots', 'voice', 'business-systems', 'custom-software', 'integrations'].flatMap((id) => coreServices.filter((s) => s.id === id));
const whatsappService = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hi Agentiq BD, one of my clients may need your help with: ')}`;
const promiseIcons: LucideIcon[] = [UserRound, FileSignature, ShieldCheck, CalendarDays, BadgeCheck, Wrench];

/** The example client, grouped by year. The hero and the commission section both show it, so the amounts always match. */
const exampleYears = [
  { year: 1, label: 'Year one', rate: commission.firstYear },
  { year: 2, label: 'Year two', rate: commission.secondYear },
].map((y) => {
  const projects = commissionExample.filter((r) => r.year === y.year);
  return { ...y, projects, paid: projects.reduce((n, r) => n + r.fee, 0), earned: projects.reduce((n, r) => n + r.earned, 0) };
});
const exampleTotal = exampleYears.reduce((n, y) => n + y.earned, 0);

/** The partner's three steps as framed photos on a wall: high, middle, low. Positions are % of the wall. */
const heroFrames = [
  { photo: photos.handshake, caption: 'You introduce', place: 'left-[7%] top-0 h-[48.5%] w-[51.5%]', crop: 'object-[45%_50%]' },
  { photo: photos.twoScreens, caption: 'We build', place: 'left-[61%] top-[17%] h-[64%] w-[39%]', crop: 'object-[38%_50%]' },
  { photo: photos.budgetCalculator, caption: 'You get paid', place: 'left-0 top-[51.5%] h-[48.5%] w-[58.5%]', crop: 'object-[50%_75%]' },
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
      <Navbar />
      <main>
        {/* ── Hero ─────────────────────────────────────────────── */}
        {/* Same warm white as the home page, with a little of its peach light behind the photos */}
        <section className="relative overflow-hidden bg-paper-50 pb-16 pt-28 text-ink sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(52%_75%_at_82%_52%,rgba(247,178,132,0.2),transparent_100%)]" />
          <div className="container-x relative grid items-center gap-14 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] lg:gap-10 xl:gap-16">
            <div>
              {/* One sentence per line; the sizes are set so neither line breaks from 640px up */}
              <h1 className="font-display text-[34px] font-bold leading-[1.08] tracking-[-0.022em] sm:text-[52px] lg:text-[39px] xl:text-[49px]">
                <span className="block">Introduce a client.</span> <span className="block text-balance text-signal-600">Get paid for two years.</span>
              </h1>
              <p className="mt-5 max-w-[33em] text-pretty text-[18px] leading-[1.6] text-[#2B2F3A] xl:text-[19px]">
                Know a business that needs AI or custom software? Send them our way. We plan, build and support the project, and you earn a share of what they pay.
              </p>

              <p className="mt-9 text-balance text-[17px] font-semibold">If your client pays us {usd(exampleYears[0].paid)} a year, you earn:</p>
              <ul className="mt-3 flex">
                {exampleYears.map((y) => (
                  <li key={y.year} className="border-ink/15 pr-5 last:border-l last:pl-5 last:pr-0 sm:pr-10 sm:last:pl-10">
                    <span className="block font-display text-[42px] font-bold leading-[1.1] tracking-[-0.03em] sm:text-[68px] lg:text-[56px] xl:text-[70px]">{usd(y.earned)}</span>{' '}
                    <span className="mt-1 block text-[15px] text-[#2B2F3A] sm:text-[17px]">
                      {y.rate}% in {y.label.toLowerCase()}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="#apply" className="inline-flex h-[52px] items-center justify-center whitespace-nowrap rounded-full bg-signal-600 px-8 text-[16.5px] font-semibold text-white transition-colors hover:bg-signal-700">
                  Apply to partner
                </a>
                <a href="#models" className="inline-flex h-[52px] items-center justify-center whitespace-nowrap rounded-full border border-ink/20 px-7 text-[16.5px] font-semibold text-ink transition-colors hover:border-ink/50">
                  See all 3 programmes
                </a>
              </div>
              <p className="mt-6 max-w-[38em] text-pretty text-[15px] leading-relaxed text-ink/65">
                Free to join, and paid within {commission.payoutDays} days after each client payment clears. Your share is calculated after agreed third-party costs, such as hosting.
              </p>
            </div>

            <ol className="relative mx-auto aspect-[1/0.98] w-full max-w-[560px]">
              {heroFrames.map((f, i) => (
                <li
                  key={f.caption}
                  className={cn('absolute flex flex-col rounded-[18px] border border-ink/[0.07] bg-white p-2 shadow-[0_24px_48px_-24px_rgba(74,32,20,0.35)] sm:p-2.5', f.place)}
                >
                  <div className="relative min-h-0 flex-1 overflow-hidden rounded-[11px]">
                    <Image src={f.photo.src} alt={f.photo.alt} fill priority sizes="(min-width: 1024px) 340px, 55vw" className={cn('object-cover', f.crop)} />
                  </div>
                  <p className="flex gap-2 px-1 pb-0.5 pt-2 text-[13px] font-semibold leading-tight sm:pt-2.5 sm:text-[15.5px]">
                    <span className="text-signal-600">{i + 1}</span>
                    {f.caption}
                  </p>
                </li>
              ))}
            </ol>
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
        <section id="commission" className="scroll-mt-16 bg-paper-50 py-20 text-ink sm:py-28">
          <div className="container-x">
            <h2 className="display max-w-[17em] text-balance text-[2.4rem] font-semibold leading-[1.06] sm:text-[3.4rem]">
              How one introduction can earn you <span className="accent-serif text-signal-600">{usd(exampleTotal)}</span>
            </h2>
            <p className="mt-5 max-w-[38em] text-pretty text-[18px] leading-[1.6] text-[#2B2F3A] sm:text-[20px]">
              You introduce a company once. Every payment it makes to us in the next 24 months earns you a share. Here is how that can add up.
            </p>

            {/* The example client: what each payment brings in, and what it adds up to */}
            <div className="mt-12 grid overflow-hidden rounded-[24px] border border-ink/10 bg-white shadow-[0_30px_60px_-40px_rgba(74,32,20,0.4)] lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
              <div className="px-5 py-7 sm:px-9 sm:py-9">
                {exampleYears.map((y) => (
                  <div key={y.year} className="mt-9 first:mt-0">
                    <h3 className="flex items-baseline justify-between gap-4 text-[19px] font-bold">
                      {y.label}
                      <span className="text-[16px] font-semibold text-signal-600">You earn {y.rate}%</span>
                    </h3>
                    <ol className="mt-3">
                      {y.projects.map((r) => (
                        <li key={r.month} className="flex items-center justify-between gap-4 border-t border-ink/10 py-3.5">
                          <div className="min-w-0">
                            <p className="text-[16.5px] font-semibold leading-snug">{r.project}</p>
                            <p className="mt-0.5 text-[15px] text-ink/65">
                              Month {r.month}, pays {usd(r.fee)}
                            </p>
                          </div>
                          <p className="shrink-0 font-display text-[22px] font-bold tracking-[-0.02em] sm:text-[26px]">+{usd(r.earned)}</p>
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>

              <div className="flex flex-col justify-center bg-[#FDF1E7] px-5 py-9 sm:px-9">
                <p className="text-[18px] font-semibold">You earn in total</p>
                <p className="mt-1 font-display text-[64px] font-bold leading-[1.05] tracking-[-0.035em] sm:text-[80px] lg:text-[66px] xl:text-[82px]">{usd(exampleTotal)}</p>
                <p className="mt-2 text-[17px] text-[#2B2F3A]">from one client, over 24 months</p>
                <dl className="mt-7 border-t border-ink/15 text-[17px]">
                  {exampleYears.map((y) => (
                    <div key={y.year} className="flex justify-between gap-4 border-b border-ink/15 py-3">
                      <dt>
                        {y.label}, {y.rate}% of {usd(y.paid)}
                      </dt>
                      <dd className="font-bold">{usd(y.earned)}</dd>
                    </div>
                  ))}
                </dl>
                <ApplyAsButton detail={{ model: 'referral', type: 'referral' }} className="mt-8 inline-flex h-14 items-center justify-center rounded-full bg-signal-600 px-7 text-[17px] font-semibold text-white transition-colors hover:bg-signal-700">
                  Become a referral partner
                </ApplyAsButton>
                <p className="mt-3 text-center text-[15px] text-ink/70">Free to join. Takes about three minutes.</p>
              </div>
            </div>
            <p className="mt-4 max-w-[60em] text-[15px] leading-relaxed text-ink/65">
              An example, not a forecast, with no third-party costs. After 24 months the commission for that client ends. Every new client you introduce starts again at {commission.firstYear}%.
            </p>

            {/* One project, worked out left to right */}
            <div className="mt-20">
              <h3 className="display text-balance text-[1.9rem] font-semibold leading-tight sm:text-[2.3rem]">What you earn on a {usd(projectExample.payment)} project</h3>
              <ol className="mt-7 grid border-y border-ink/15 md:grid-cols-[1fr_1fr_1fr_1.15fr]">
                {[
                  { label: 'Your client pays', value: usd(projectExample.payment), note: 'The project price' },
                  { label: 'Agreed costs come out', value: `−${usd(projectExample.costs)}`, note: 'Hosting and API usage' },
                  { label: 'Your share is based on', value: usd(projectExample.base), note: 'Taxes are never deducted' },
                  { label: `You earn ${commission.firstYear}%`, value: usd(projectExample.earned), note: `Paid within ${commission.payoutDays} days`, result: true },
                ].map((c) => (
                  <li
                    key={c.label}
                    className={cn(
                      'flex items-center justify-between gap-4 border-t border-ink/15 py-4 first:border-t-0 md:block md:border-l md:border-t-0 md:px-6 md:py-7 md:first:border-l-0 md:first:pl-0',
                      c.result && 'text-signal-600',
                    )}
                  >
                    <div>
                      <p className="text-[16.5px] font-semibold">{c.label}</p>
                      <p className={cn('text-[15px] md:hidden', !c.result && 'text-ink/65')}>{c.note}</p>
                    </div>
                    <p className={cn('shrink-0 font-display font-bold leading-none tracking-[-0.025em] md:mt-2 md:flex md:h-[56px] md:items-end', c.result ? 'text-[32px] md:text-[44px] xl:text-[52px]' : 'text-[24px] md:text-[32px] xl:text-[38px]')}>{c.value}</p>
                    <p className={cn('mt-2.5 hidden text-[15px] md:block', !c.result && 'text-ink/65')}>{c.note}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-4 max-w-[46em] text-pretty text-[17px] leading-relaxed text-[#2B2F3A]">
                If the project has no third-party costs, you earn the full {commission.firstYear}%, which is {usd(projectExample.earnedWithoutCosts)}.
              </p>
            </div>

            {/* What a partner worries about before sending a client */}
            <ul className="mt-20 grid gap-x-12 gap-y-9 md:grid-cols-3">
              {[
                { icon: Banknote, title: 'You are paid fast', text: `Within ${commission.payoutDays} days after each client payment clears. You do not wait for the project to be finished.` },
                { icon: ShieldCheck, title: 'Your client stays registered to you', text: 'You get a signed agreement and written confirmation, so there is no doubt about who introduced them.' },
                { icon: FileSignature, title: 'Nothing is deducted by surprise', text: 'Any third-party cost is listed in writing before the project begins. If it is not listed, it is not deducted.' },
              ].map(({ icon: Icon, title, text }) => (
                <li key={title}>
                  <Icon className="h-7 w-7 text-signal-600" strokeWidth={1.75} aria-hidden />
                  <h3 className="mt-4 text-balance text-[19px] font-bold leading-snug">{title}</h3>
                  <p className="mt-2 text-pretty text-[17px] leading-relaxed text-ink/70">{text}</p>
                </li>
              ))}
            </ul>

            {/* Full terms stay on the page, folded away so they do not compete with the offer */}
            <details className="group mt-14 border-y border-ink/15">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[18px] font-semibold marker:hidden [&::-webkit-details-marker]:hidden">
                Read all commission terms
                <Plus className="h-5 w-5 shrink-0 transition-transform group-open:rotate-45" aria-hidden />
              </summary>
              <dl className="grid gap-x-14 gap-y-7 pb-9 pt-3 md:grid-cols-2">
                {[...referralRules, { title: 'How you are paid', text: payoutMethodText }].map((r) => (
                  <div key={r.title}>
                    <dt className="text-[16.5px] font-semibold">{r.title}</dt>
                    <dd className="mt-1.5 text-pretty text-[16px] leading-relaxed text-ink/70">{r.text}</dd>
                  </div>
                ))}
              </dl>
            </details>

            <div className="mt-14 flex flex-col gap-8 rounded-[24px] bg-[#FDF1E7] px-6 py-9 sm:px-10 sm:py-11 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
              <div>
                <h3 className="display text-balance text-[1.9rem] font-semibold leading-tight sm:text-[2.3rem]">Already have a client in mind?</h3>
                <p className="mt-2 max-w-[34em] text-pretty text-[17px] leading-relaxed text-[#2B2F3A] sm:text-[18px]">Apply today. You read and sign the agreement first, then introduce them, so your commission is protected from day one.</p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <ApplyAsButton detail={{ model: 'referral', type: 'referral' }} className="inline-flex h-14 items-center justify-center whitespace-nowrap rounded-full bg-signal-600 px-7 text-[17px] font-semibold text-white transition-colors hover:bg-signal-700">
                  Become a referral partner
                </ApplyAsButton>
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-ink/25 px-6 text-[17px] font-semibold transition-colors hover:border-ink/60">
                  <MessageCircle className="h-5 w-5" aria-hidden />
                  Ask on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── Each programme, step by step ─────────────────────── */}
        <section id="process" className="relative scroll-mt-16 bg-[#120B09] py-20 text-paper sm:py-28">
          {/* Dark into brand orange. The layer is one screen tall and stays put, so the light never moves behind the cards. */}
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="grain sticky top-0 h-svh max-h-full bg-[radial-gradient(75%_85%_at_100%_100%,#E4532A_0%,rgba(190,62,30,0.8)_26%,rgba(104,34,18,0.55)_54%,transparent_82%),radial-gradient(55%_60%_at_0%_100%,rgba(150,48,24,0.55),transparent_78%)]" />
          </div>
          <div className="container-x relative">
            <h2 className="display max-w-[15em] text-balance text-[2.4rem] font-semibold leading-[1.06] sm:text-[3.4rem]">
              From first introduction <span className="accent-serif text-[#FF9A73]">to getting paid</span>
            </h2>
            <p className="mt-5 max-w-[36em] text-pretty text-[18px] leading-[1.6] text-paper/80 sm:text-[20px]">
              Every step of each programme, in order. The steps in red are where the money reaches you.
            </p>
            <div className="mt-12 lg:mt-14">
              <ProgrammeStack />
            </div>

            {/* Comes into view right under the finished stack, when all three options have been seen */}
            <div className="mt-12 flex flex-col gap-7 lg:mt-14 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
              <div>
                <h3 className="display text-balance text-[2rem] font-semibold leading-[1.1] sm:text-[2.6rem]">Ready to bring your first client?</h3>
                <p className="mt-3 max-w-[33em] text-pretty text-[18px] leading-[1.55] text-paper/85">
                  Apply in about three minutes. If you are not sure which programme fits, choose “Not sure yet” and we will help you decide.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <ApplyAsButton detail={{}} className="inline-flex h-14 items-center justify-center whitespace-nowrap rounded-full bg-paper px-8 text-[17px] font-semibold text-ink transition-colors hover:bg-white">
                  Apply to partner
                </ApplyAsButton>
                <a
                  href={site.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-paper/60 bg-ink/25 px-7 text-[17px] font-semibold text-paper transition-colors hover:border-paper hover:bg-ink/45"
                >
                  <CalendarDays className="h-5 w-5" aria-hidden />
                  Book a call first
                </a>
              </div>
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
              <SectionHeading dark label="What you can offer your clients" title={<>AI and software, <span className="accent-serif block text-signal">one engineering team.</span></>}>
                Refer any of these, deliver them with us or sell them under your own brand.
              </SectionHeading>
              <Link href="/services" className="inline-flex shrink-0 items-center gap-2 text-[15px] font-medium text-paper/75 transition-colors hover:text-signal-300">
                See all {coreServices.length} services
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {offered.map((s, i) => (
                <Reveal as="li" key={s.id} delay={(i % 3) * 0.06}>
                  <Link href={`/services/${s.id}`} className="group block h-full overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.03] transition-colors hover:border-white/25">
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

            <div className="mt-10 flex flex-col gap-7 rounded-[24px] bg-[#FDF1E7] px-6 py-9 text-ink sm:px-10 sm:py-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
              <div>
                <h3 className="display text-balance text-[1.9rem] font-semibold leading-tight sm:text-[2.3rem]">Does a client need one of these?</h3>
                <p className="mt-2 max-w-[33em] text-pretty text-[17px] leading-relaxed text-[#2B2F3A] sm:text-[18px]">
                  Tell us which one when you apply. We talk it through with you before you promise your client anything.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <ApplyAsButton detail={{}} className="inline-flex h-14 items-center justify-center whitespace-nowrap rounded-full bg-signal-600 px-8 text-[17px] font-semibold text-white transition-colors hover:bg-signal-700">
                  Apply to partner
                </ApplyAsButton>
                <a href={whatsappService} target="_blank" rel="noopener noreferrer" className="inline-flex h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-ink/25 px-6 text-[17px] font-semibold transition-colors hover:border-ink/60">
                  <MessageCircle className="h-5 w-5" aria-hidden />
                  Ask on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── What you can count on ────────────────────────────── */}
        <section className="bg-paper-200/60 py-20 text-ink sm:py-28">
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


        {/* ── Apply ────────────────────────────────────────────── */}
        <section id="apply" className="scroll-mt-16 bg-paper py-16 text-ink sm:py-24">
          <div className="container-x">
            <h2 className="display text-[2.5rem] font-semibold leading-[1.05] sm:text-[3.6rem]">
              Apply to partner <span className="accent-serif block text-signal">in three steps</span>
            </h2>
            <p className="mt-5 max-w-[36em] text-pretty text-[18px] leading-[1.6] text-ink/70 sm:text-[20px]">
              It takes about three minutes. There is no fee and no commitment, and we read every application.
            </p>
            <div className="mt-9 sm:mt-12">
              <PartnerApply />
            </div>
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
