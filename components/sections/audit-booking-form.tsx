'use client';

import { AlertCircle, ArrowLeft, ArrowRight, Building2, Check, Loader2, Lock, Mail, MessageCircle, MonitorSmartphone, PencilLine, Users } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ChoiceCard, FieldError, Pill, Select, TextArea, TextField } from '@/components/forms/form-ui';
import {
  aiUseOptions,
  BANGLADESH,
  bookingGroups,
  bookingMailto,
  bookingWhatsApp,
  emptyBooking,
  fieldStep,
  focusOptions,
  industryOptions,
  inPersonNote,
  limits,
  locationOf,
  meetingLabel,
  meetingModeFor,
  minOverview,
  otherCountries,
  platformOptions,
  replyTime,
  teamSizeOptions,
  timeOfDayOptions,
  timelineOptions,
  toolOptions,
  validateBooking,
  type AuditBooking,
  type BookingErrors,
} from '@/lib/audit-booking';
import { cn } from '@/lib/utils';

/** Kept in sessionStorage, not localStorage: business details stay only in this browser tab and go when it closes. */
const DRAFT_KEY = 'agentiq:audit-booking';

const stepsMeta = [
  { title: 'About you', heading: 'Tell us about you', hint: 'So we know who to reply to' },
  { title: 'Business', heading: 'Tell us about the business', hint: 'A short overview is enough' },
  { title: 'Audit focus', heading: 'What should we look at?', hint: 'This is what we prepare the discovery call around' },
  { title: 'Meeting', heading: 'How would you like to meet?', hint: 'Pick what suits you. We confirm the exact time' },
  { title: 'Review', heading: 'Check and book', hint: 'Make sure everything looks right' },
];
const LAST = stepsMeta.length - 1;

type SendError = 'network' | 'rate_limited' | 'not_configured' | 'send_failed';

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

/** `preset` fills in answers the page already knows: the 2027 offer pages set the industry and the offer name. */
export function AuditBookingForm({ preset }: { preset?: Partial<Pick<AuditBooking, 'industry' | 'offer'>> }) {
  const [b, setB] = useState<AuditBooking>(emptyBooking);
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [errors, setErrors] = useState<BookingErrors>({});
  const [sent, setSent] = useState<{ email: string; confirmation: boolean; meeting: string } | null>(null);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<SendError | null>(null);
  const [hp, setHp] = useState('');
  const startedAt = useRef(0);
  const loaded = useRef(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    let timezone = '';
    try {
      timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    } catch {}
    try {
      const raw = sessionStorage.getItem(DRAFT_KEY);
      setB({ ...emptyBooking, ...(raw ? JSON.parse(raw) : {}), offer: '', ...preset, timezone, consent: false });
    } catch {
      setB((prev) => ({ ...prev, ...preset, timezone }));
    }
    loaded.current = true;
    startedAt.current = Date.now();
    // Only on load: `preset` never changes while a page is open.
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      // Time zone is detected again on every visit and consent is always asked fresh, so neither is saved.
      const draft = { ...b, timezone: '', consent: false };
      if (JSON.stringify(draft) === JSON.stringify(emptyBooking)) sessionStorage.removeItem(DRAFT_KEY);
      else sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch {}
  }, [b]);

  const set = <K extends keyof AuditBooking>(k: K, v: AuditBooking[K]) => {
    setB((prev) => ({ ...prev, [k]: v }));
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
  };
  const toggle = (k: 'focus' | 'tools' | 'timeOfDay', v: string) => {
    const list = b[k];
    set(k, list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  };

  const focusHeading = () =>
    setTimeout(() => panelRef.current?.querySelector<HTMLElement>('[data-step-heading]')?.focus({ preventScroll: true }), reduce ? 0 : 340);

  const scrollToTop = () => {
    const el = rootRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 96;
    if (window.scrollY > top) window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
  };

  const goTo = (next: number) => {
    setDir(next > step ? 1 : -1);
    setStep(next);
    setErrors({});
    scrollToTop();
    focusHeading();
  };

  const showErrors = (e: BookingErrors) => {
    setErrors(e);
    const first = Object.keys(e)[0];
    requestAnimationFrame(() => panelRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus());
  };

  /** Sends the visitor back to the first step that has a problem, then shows the messages there. */
  const backTo = (e: BookingErrors) => {
    const s = Math.min(...Object.keys(e).map((k) => fieldStep[k as keyof AuditBooking] ?? LAST));
    if (s === step) return showErrors(e);
    goTo(s);
    setTimeout(() => setErrors(e), 360);
  };

  const next = () => {
    const e = validateBooking(b, step);
    if (Object.keys(e).length) return showErrors(e);
    goTo(step + 1);
  };

  const submit = async () => {
    if (sending) return;
    const all = validateBooking(b);
    if (Object.keys(all).length) return backTo(all);
    setSending(true);
    setSendError(null);
    try {
      const res = await fetch('/api/audit-booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ booking: b, hp, startedAt: startedAt.current }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; confirmation?: boolean; fields?: BookingErrors };
      if (res.ok && data.ok) {
        setSent({ email: b.email, confirmation: data.confirmation !== false, meeting: meetingLabel(b) });
        setB({ ...emptyBooking, timezone: b.timezone });
        try {
          sessionStorage.removeItem(DRAFT_KEY);
        } catch {}
        scrollToTop();
        focusHeading();
        return;
      }
      if (res.status === 422 && data.fields) return backTo(data.fields);
      setSendError(res.status === 429 ? 'rate_limited' : res.status === 503 ? 'not_configured' : 'send_failed');
    } catch {
      setSendError('network');
    } finally {
      setSending(false);
    }
  };

  const startOver = () => {
    setB((prev) => ({ ...emptyBooking, timezone: prev.timezone }));
    setSent(null);
    setSendError(null);
    setStep(0);
    startedAt.current = Date.now();
  };

  const progress = sent ? 100 : (step / LAST) * 100;
  const inBD = b.location === 'bd';
  const mode = meetingModeFor(b);

  return (
    <div ref={rootRef} className="overflow-hidden rounded-[28px] border border-ink/10 bg-white shadow-[0_40px_80px_-50px_rgba(10,10,11,0.45)]">
      {/* Progress */}
      <div className="border-b border-ink/10 px-5 pb-5 pt-6 sm:px-8">
        <ol className="grid grid-cols-5 gap-2" aria-label="Booking steps">
          {stepsMeta.map((s, i) => {
            const done = Boolean(sent) || i < step;
            const current = !sent && i === step;
            return (
              <li key={s.title} className="min-w-0">
                <button
                  type="button"
                  disabled={!done || Boolean(sent)}
                  onClick={() => goTo(i)}
                  aria-current={current ? 'step' : undefined}
                  aria-label={`Step ${i + 1}: ${s.title}${done ? ' (done)' : ''}`}
                  className="group flex w-full min-w-0 items-center gap-2 text-left disabled:cursor-default"
                >
                  <span
                    className={cn(
                      'flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold transition-colors',
                      done && 'bg-ink text-paper group-enabled:group-hover:bg-signal',
                      current && 'bg-signal text-paper',
                      !done && !current && 'bg-paper-200 text-ink/45',
                    )}
                  >
                    {done ? <Check className="h-3.5 w-3.5" /> : i + 1}
                  </span>
                  <span className={cn('hidden truncate text-sm font-medium xl:block', current ? 'text-ink' : 'text-ink/50')}>{s.title}</span>
                </button>
              </li>
            );
          })}
        </ol>
        <div className="mt-4 h-1 overflow-hidden rounded-full bg-paper-200">
          <motion.div className="h-full rounded-full bg-signal" animate={{ width: `${progress}%` }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} />
        </div>
        {!sent && (
          <p className="mt-3 text-sm text-ink/50 xl:hidden" aria-live="polite">
            Step {step + 1} of {stepsMeta.length} · {stepsMeta[step].title}
          </p>
        )}
      </div>

      <div ref={panelRef} className="relative px-5 py-7 sm:px-8 sm:py-9">
        <AnimatePresence mode="wait" initial={false} custom={dir}>
          <motion.div
            key={sent ? 'sent' : step}
            custom={dir}
            initial={reduce ? false : { opacity: 0, x: dir * 28 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, x: dir * -28 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {sent ? (
              <Sent {...sent} onStartOver={startOver} />
            ) : (
              <form
                noValidate
                onSubmit={(ev) => {
                  ev.preventDefault();
                  if (step < LAST) next();
                  else submit();
                }}
              >
                {/* Honeypot: hidden from people, filled in by bots. The API ignores any booking that has it. */}
                <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label>
                    Leave this empty
                    <input type="text" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
                  </label>
                </div>

                <div>
                  <p className="eyebrow text-signal">
                    Step {step + 1} of {stepsMeta.length}
                  </p>
                  <h3 data-step-heading tabIndex={-1} className="display mt-2 text-2xl font-semibold text-ink outline-none sm:text-3xl">
                    {stepsMeta[step].heading}
                  </h3>
                  <p className="mt-1.5 text-ink/55">{stepsMeta[step].hint}.</p>
                </div>

                {step === 0 && (
                  <div className="mt-7 space-y-7">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <TextField label="Your name" required value={b.name} onChange={(v) => set('name', v)} error={errors.name} field="name" autoComplete="name" placeholder="e.g. Rahim Uddin" />
                      <TextField
                        label="Position"
                        required
                        value={b.position}
                        onChange={(v) => set('position', v)}
                        error={errors.position}
                        field="position"
                        autoComplete="organization-title"
                        placeholder="e.g. Owner, CEO, Operations Manager"
                      />
                      <TextField label="Work email" required type="email" value={b.email} onChange={(v) => set('email', v)} error={errors.email} field="email" autoComplete="email" inputMode="email" placeholder="you@company.com" />
                      <TextField
                        label="Phone / WhatsApp"
                        required
                        type="tel"
                        value={b.phone}
                        onChange={(v) => set('phone', v)}
                        error={errors.phone}
                        field="phone"
                        autoComplete="tel"
                        inputMode="tel"
                        maxLength={40}
                        placeholder="+880 1XXX-XXXXXX"
                      />
                    </div>
                    <Select
                      label="Country"
                      required
                      value={b.country}
                      onChange={(v) => {
                        setB((prev) => ({ ...prev, country: v, location: locationOf(v), ...(v === BANGLADESH ? {} : { meeting: 'online' as const, city: '' }) }));
                        if (errors.country) setErrors((prev) => ({ ...prev, country: undefined }));
                      }}
                      options={[BANGLADESH, { group: 'Other countries', items: otherCountries }]}
                      placeholder="Select the country where the business is based"
                      error={errors.country}
                      field="country"
                      autoComplete="country-name"
                      className="sm:max-w-md"
                      hint={
                        b.country === BANGLADESH
                          ? 'In Bangladesh you can meet us online or in person.'
                          : b.country
                            ? 'Outside Bangladesh we meet online.'
                            : 'In Bangladesh you can meet us online or in person. Elsewhere we meet online.'
                      }
                    />
                  </div>
                )}

                {step === 1 && (
                  <div className="mt-7 space-y-7">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <TextField label="Business name" required value={b.business} onChange={(v) => set('business', v)} error={errors.business} field="business" autoComplete="organization" placeholder="e.g. Rahman Traders Ltd." />
                      <TextField
                        label="Website URL"
                        optional
                        value={b.website}
                        onChange={(v) => set('website', v)}
                        field="website"
                        autoComplete="url"
                        inputMode="url"
                        placeholder="https:// or your Facebook page"
                      />
                    </div>
                    <fieldset>
                      <legend className="text-[15px] font-semibold text-ink">
                        Industry <span className="text-signal">*</span>
                      </legend>
                      <div className="mt-3 flex flex-wrap gap-2" role="radiogroup">
                        {industryOptions.map((o, i) => (
                          <Pill key={o} type="radio" name="industry" checked={b.industry === o} onChange={() => set('industry', o)} dataField={i === 0 ? 'industry' : undefined} invalid={Boolean(errors.industry)}>
                            {o}
                          </Pill>
                        ))}
                      </div>
                      <FieldError msg={errors.industry} />
                    </fieldset>
                    <fieldset>
                      <legend className="text-[15px] font-semibold text-ink">
                        Team size <span className="text-signal">*</span>
                      </legend>
                      <div className="mt-3 flex flex-wrap gap-2" role="radiogroup">
                        {teamSizeOptions.map((o, i) => (
                          <Pill key={o} type="radio" name="teamSize" checked={b.teamSize === o} onChange={() => set('teamSize', o)} dataField={i === 0 ? 'teamSize' : undefined} invalid={Boolean(errors.teamSize)}>
                            <Users className="h-3.5 w-3.5 opacity-60" />
                            {o}
                          </Pill>
                        ))}
                      </div>
                      <FieldError msg={errors.teamSize} />
                    </fieldset>
                    <TextArea
                      label="Business overview"
                      required
                      value={b.overview}
                      onChange={(v) => set('overview', v)}
                      error={errors.overview}
                      field="overview"
                      max={limits.long}
                      hint={`What you sell, who your customers are and how orders or work come in. At least ${minOverview} characters.`}
                      placeholder="e.g. We make and export knitwear. About 40 buyers abroad, orders come by email and WhatsApp, production is tracked in Excel."
                    />
                  </div>
                )}

                {step === 2 && (
                  <div className="mt-7 space-y-7">
                    <fieldset>
                      <legend className="text-[15px] font-semibold text-ink">
                        Which areas would you like to improve? <span className="text-signal">*</span>
                      </legend>
                      <p className="mt-1 text-sm text-ink/55">Pick all that apply.</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {focusOptions.map((o, i) => (
                          <Pill key={o} type="checkbox" name="focus" checked={b.focus.includes(o)} onChange={() => toggle('focus', o)} dataField={i === 0 ? 'focus' : undefined} invalid={Boolean(errors.focus)}>
                            {o}
                          </Pill>
                        ))}
                      </div>
                      <FieldError msg={errors.focus} />
                    </fieldset>
                    <TextArea
                      label="What takes your team the most time today?"
                      required
                      value={b.bottleneck}
                      onChange={(v) => set('bottleneck', v)}
                      error={errors.bottleneck}
                      field="bottleneck"
                      max={limits.long}
                      rows={3}
                      hint="One task or process that feels slow, manual or error-prone."
                      placeholder="e.g. Two people copy orders from WhatsApp into Excel every evening, then type invoices by hand."
                    />
                    <fieldset>
                      <legend className="text-[15px] font-semibold text-ink">
                        Tools you use today <span className="font-normal text-ink/45">(optional)</span>
                      </legend>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {toolOptions.map((o) => (
                          <Pill key={o} type="checkbox" name="tools" checked={b.tools.includes(o)} onChange={() => toggle('tools', o)}>
                            {o}
                          </Pill>
                        ))}
                      </div>
                      <TextField label="Other tools or software" optional value={b.otherTools} onChange={(v) => set('otherTools', v)} field="otherTools" placeholder="e.g. Tally, Shopify, Odoo" className="mt-4 sm:max-w-md" />
                    </fieldset>
                    <div className="grid gap-7 sm:grid-cols-2">
                      <fieldset>
                        <legend className="text-[15px] font-semibold text-ink">
                          Using AI already? <span className="font-normal text-ink/45">(optional)</span>
                        </legend>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {aiUseOptions.map((o) => (
                            <Pill key={o} type="radio" name="aiUse" checked={b.aiUse === o} onChange={() => set('aiUse', b.aiUse === o ? '' : o)}>
                              {o}
                            </Pill>
                          ))}
                        </div>
                      </fieldset>
                      <fieldset>
                        <legend className="text-[15px] font-semibold text-ink">
                          When would you act on it? <span className="font-normal text-ink/45">(optional)</span>
                        </legend>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {timelineOptions.map((o) => (
                            <Pill key={o} type="radio" name="timeline" checked={b.timeline === o} onChange={() => set('timeline', b.timeline === o ? '' : o)}>
                              {o}
                            </Pill>
                          ))}
                        </div>
                      </fieldset>
                    </div>
                    <TextArea
                      label="What would a good result from this audit look like?"
                      optional
                      value={b.goal}
                      onChange={(v) => set('goal', v)}
                      field="goal"
                      max={limits.long}
                      rows={3}
                      placeholder="e.g. Know whether we should automate order entry or buy an ERP first."
                    />
                  </div>
                )}

                {step === 3 && (
                  <div className="mt-7 space-y-7">
                    {inBD ? (
                      <fieldset>
                        <legend className="text-[15px] font-semibold text-ink">
                          Meeting type <span className="text-signal">*</span>
                        </legend>
                        <div className="mt-3 grid gap-2.5 sm:grid-cols-2" role="radiogroup">
                          <ChoiceCard name="meeting" checked={b.meeting === 'online'} onChange={() => set('meeting', 'online')} dataField="meeting" invalid={Boolean(errors.meeting)}>
                            <span className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors', b.meeting === 'online' ? 'bg-signal text-paper' : 'bg-paper-200 text-ink/70')}>
                              <MonitorSmartphone className="h-5 w-5" />
                            </span>
                            <span>
                              <span className="block font-medium">Online</span>
                              <span className="block text-sm text-ink/55">A short video call</span>
                            </span>
                          </ChoiceCard>
                          <ChoiceCard name="meeting" checked={b.meeting === 'in-person'} onChange={() => set('meeting', 'in-person')} invalid={Boolean(errors.meeting)}>
                            <span className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors', b.meeting === 'in-person' ? 'bg-signal text-paper' : 'bg-paper-200 text-ink/70')}>
                              <Building2 className="h-5 w-5" />
                            </span>
                            <span>
                              <span className="block font-medium">In person</span>
                              <span className="block text-sm text-ink/55">Face to face, in Bangladesh</span>
                            </span>
                          </ChoiceCard>
                        </div>
                        <FieldError msg={errors.meeting} />
                      </fieldset>
                    ) : (
                      <div className="flex items-start gap-3 rounded-2xl border border-ink/10 bg-paper/60 p-4">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ink text-paper">
                          <MonitorSmartphone className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="font-medium text-ink">We will meet online</p>
                          <p className="mt-0.5 text-sm leading-relaxed text-ink/60">
                            A short video call{b.country ? `, at a time that works in ${b.country}` : ''}. In-person meetings are available in Bangladesh only.
                          </p>
                        </div>
                      </div>
                    )}

                    {mode === 'in-person' && (
                      <div>
                        <TextField
                          label="City / area"
                          required
                          value={b.city}
                          onChange={(v) => set('city', v)}
                          error={errors.city}
                          field="city"
                          autoComplete="address-level2"
                          placeholder="e.g. Gulshan, Dhaka"
                          className="sm:max-w-md"
                        />
                        <p className="mt-2 text-sm text-ink/55">{inPersonNote}</p>
                      </div>
                    )}

                    {mode === 'online' && (inBD ? b.meeting === 'online' : true) && (
                      <fieldset>
                        <legend className="text-[15px] font-semibold text-ink">
                          Preferred video app <span className="font-normal text-ink/45">(optional)</span>
                        </legend>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {platformOptions.map((o) => (
                            <Pill key={o} type="radio" name="platform" checked={b.platform === o} onChange={() => set('platform', b.platform === o ? '' : o)}>
                              {o}
                            </Pill>
                          ))}
                        </div>
                      </fieldset>
                    )}

                    <div className="grid gap-7 sm:grid-cols-[minmax(0,240px)_1fr]">
                      <TextField label="Preferred date" optional type="date" value={b.date} onChange={(v) => set('date', v)} error={errors.date} field="date" min={today()} />
                      <fieldset>
                        <legend className="text-[15px] font-semibold text-ink">
                          Best time of day <span className="font-normal text-ink/45">(optional)</span>
                        </legend>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {timeOfDayOptions.map((o) => (
                            <Pill key={o} type="checkbox" name="timeOfDay" checked={b.timeOfDay.includes(o)} onChange={() => toggle('timeOfDay', o)}>
                              {o}
                            </Pill>
                          ))}
                        </div>
                      </fieldset>
                    </div>
                    {b.timezone && <p className="-mt-3 text-sm text-ink/45">Times are in your time zone: {b.timezone}.</p>}
                  </div>
                )}

                {step === LAST && (
                  <div className="mt-7 space-y-4">
                    {bookingGroups(b).map((g) => (
                      <div key={g.title} className="rounded-2xl border border-ink/10 bg-paper/50 p-5">
                        <div className="flex items-center justify-between gap-3">
                          <p className="eyebrow text-ink/50">{g.title}</p>
                          <button type="button" onClick={() => goTo(g.step)} className="inline-flex items-center gap-1.5 text-sm font-medium text-ink/60 transition-colors hover:text-signal">
                            <PencilLine className="h-3.5 w-3.5" />
                            Edit
                          </button>
                        </div>
                        <dl className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-[170px_1fr]">
                          {g.rows
                            .filter(([, v]) => v.trim())
                            .map(([k, v]) => (
                              <div key={k} className="contents">
                                <dt className="text-sm text-ink/50">{k}</dt>
                                <dd className="whitespace-pre-line break-words text-[15px] text-ink">{v}</dd>
                              </div>
                            ))}
                        </dl>
                      </div>
                    ))}

                    <label
                      className={cn(
                        'flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-signal/50',
                        b.consent ? 'border-ink/20 bg-white' : errors.consent ? 'border-signal/60 bg-signal/[0.04]' : 'border-ink/10 bg-white',
                      )}
                    >
                      <input type="checkbox" checked={b.consent} onChange={(e) => set('consent', e.target.checked)} data-field="consent" className="sr-only" />
                      <span className={cn('mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors', b.consent ? 'border-signal bg-signal text-paper' : 'border-ink/25')}>
                        {b.consent && <Check className="h-3.5 w-3.5" />}
                      </span>
                      <span className="text-[15px] leading-relaxed text-ink/75">
                        I agree that Agentiq BD may use these details to prepare my audit and contact me about it, as described in the{' '}
                        <Link href="/privacy" target="_blank" className="font-medium text-ink underline underline-offset-4 hover:text-signal">
                          privacy policy
                        </Link>
                        .
                      </span>
                    </label>
                    <FieldError msg={errors.consent} />
                  </div>
                )}

                {/* Navigation */}
                <div className="mt-9 flex flex-col-reverse gap-3 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  {step > 0 ? (
                    <button type="button" onClick={() => goTo(step - 1)} className="inline-flex h-12 items-center justify-center gap-2 rounded-full px-5 text-[15px] font-medium text-ink/65 transition-colors hover:text-ink">
                      <ArrowLeft className="h-4 w-4" />
                      Back
                    </button>
                  ) : (
                    <p className="inline-flex items-center gap-2 text-sm text-ink/45">
                      <Lock className="h-3.5 w-3.5" />
                      Private. Used only for your audit.
                    </p>
                  )}

                  {step < LAST ? (
                    <button type="submit" className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-7 text-[15px] font-medium text-paper transition-colors hover:bg-signal">
                      Continue
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={sending}
                      className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-signal px-8 text-[15px] font-medium text-paper transition-colors hover:bg-signal-600 disabled:cursor-wait disabled:opacity-80"
                    >
                      {sending ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Booking…
                        </>
                      ) : (
                        <>
                          Book my free audit
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </>
                      )}
                    </button>
                  )}
                </div>
                {step === LAST && !sendError && (
                  <p className="mt-4 text-sm leading-relaxed text-ink/50 sm:text-right">
                    We’ll email a confirmation to <span className="font-medium text-ink/70">{b.email}</span>.
                  </p>
                )}
                {step === LAST && sendError && <SendFailed kind={sendError} b={b} />}
              </form>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function SendFailed({ kind, b }: { kind: SendError; b: AuditBooking }) {
  const text = {
    network: 'We could not reach our server. Check your connection and press Book again.',
    rate_limited: 'Too many tries in a short time. Please wait a few minutes and try again.',
    not_configured: 'Our booking form is having a problem right now. You can still send your request in one tap:',
    send_failed: 'Something went wrong on our side. Press Book to try again, or send your request in one tap:',
  }[kind];
  const showFallback = kind === 'not_configured' || kind === 'send_failed';
  return (
    <div role="alert" className="mt-5 rounded-2xl border border-signal/30 bg-signal/[0.05] p-4 text-sm">
      <p className="flex items-start gap-2 font-medium text-ink">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
        {text}
      </p>
      {showFallback && (
        <div className="mt-3 flex flex-wrap gap-2 pl-6">
          <a href={bookingMailto(b)} className="inline-flex h-9 items-center gap-2 rounded-full bg-ink px-4 font-medium text-paper transition-colors hover:bg-signal">
            <Mail className="h-4 w-4" />
            Send by email
          </a>
          <a
            href={bookingWhatsApp(b)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-2 rounded-full border border-ink/20 px-4 font-medium text-ink transition-colors hover:border-ink/50"
          >
            <MessageCircle className="h-4 w-4" />
            Send on WhatsApp
          </a>
        </div>
      )}
    </div>
  );
}

function Sent({ email, confirmation, meeting, onStartOver }: { email: string; confirmation: boolean; meeting: string; onStartOver: () => void }) {
  const next = [
    { title: 'We confirm a time', text: `By email or WhatsApp${replyTime ? `, ${replyTime}` : ''}.` },
    { title: 'Discovery call', text: `${meeting}. We go through your workflows together.` },
    { title: 'Roadmap in 48 hours', text: 'Your top 3 opportunities and a prioritised plan, after the call.' },
  ];
  return (
    <div className="py-4 text-center">
      <motion.span
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-signal text-paper"
      >
        <Check className="h-8 w-8" />
      </motion.span>
      <h3 data-step-heading tabIndex={-1} className="display mt-6 text-3xl font-semibold text-ink outline-none">
        Your audit is booked. Thank you!
      </h3>
      <p className="mx-auto mt-3 max-w-md text-pretty leading-relaxed text-ink/65">
        {confirmation ? (
          <>
            We’ve sent a confirmation to <span className="font-medium text-ink">{email}</span>. If you don’t see it, check your spam folder.
          </>
        ) : (
          <>Your request is with our team. We’ll reply to {email} shortly.</>
        )}
      </p>

      <ol className="mx-auto mt-8 grid max-w-xl gap-3 text-left sm:grid-cols-3">
        {next.map((n, i) => (
          <li key={n.title} className="rounded-2xl border border-ink/10 bg-paper/60 p-4">
            <span className="font-mono text-xs font-semibold text-signal">0{i + 1}</span>
            <p className="mt-1.5 font-semibold text-ink">{n.title}</p>
            <p className="mt-1 break-words text-sm leading-relaxed text-ink/60">{n.text}</p>
          </li>
        ))}
      </ol>
      <p className="mx-auto mt-6 inline-flex items-center gap-2 text-sm text-ink/50">
        <Lock className="h-3.5 w-3.5" />
        Your details stay private and are used only for your audit.
      </p>

      <div>
        <button type="button" onClick={onStartOver} className="mt-6 text-sm font-medium text-ink/60 underline-offset-4 hover:text-ink hover:underline">
          Book for another business
        </button>
      </div>
    </div>
  );
}
