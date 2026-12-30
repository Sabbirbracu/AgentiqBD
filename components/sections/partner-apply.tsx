'use client';

import { AlertCircle, ArrowLeft, CalendarDays, Check, FileSignature, Loader2, Mail, MessageCircle, type LucideIcon } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { FieldError, Pill, Select, TextArea, TextField } from '@/components/forms/form-ui';
import {
  applicationMailto,
  applicationWhatsApp,
  commissionExample,
  emptyApplication,
  modelOptions,
  models,
  partnerCountries,
  partnerTypes,
  replyTime,
  serviceOptions,
  stepWithError,
  validateApplication,
  volumeOptions,
  type ApplicationErrors,
  type ModelId,
  type PartnerApplication,
  type PartnerTypeId,
} from '@/lib/partners';
import { site } from '@/lib/content';
import { cn } from '@/lib/utils';

const DRAFT_KEY = 'agentiq:partner-application';
/** Fired by "Apply as …" buttons elsewhere on the page to preselect a model or partner type. */
export const PRESELECT_EVENT = 'agentiq:partner-preselect';
export type PreselectDetail = { model?: ModelId; type?: PartnerTypeId };

/** Easy taps first, contact details last. */
const steps = [
  { label: 'Programme', heading: 'How would you like to work with us?', next: 'Next: your clients' },
  { label: 'Clients', heading: 'What do your clients need?', next: 'Next: your details' },
  { label: 'Details', heading: 'Where should we reply?', next: '' },
];
const lastStep = steps.length - 1;

type Errors = ApplicationErrors;
type SendError = 'network' | 'rate_limited' | 'not_configured' | 'send_failed';

export function PartnerApply() {
  const [a, setA] = useState<PartnerApplication>(emptyApplication);
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<SendError | null>(null);
  const [hp, setHp] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const startedAt = useRef(0);
  const loaded = useRef(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // Restore a saved draft, so a visitor who leaves to check something does not lose their answers.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (raw) {
        const draft = { ...emptyApplication, ...JSON.parse(raw) } as PartnerApplication;
        // Drafts from when the country was typed by hand: ask again unless it matches the list.
        setA({ ...draft, country: partnerCountries.includes(draft.country) ? draft.country : '' });
      }
    } catch {}
    loaded.current = true;
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      const empty = JSON.stringify(a) === JSON.stringify(emptyApplication);
      if (empty) localStorage.removeItem(DRAFT_KEY);
      else localStorage.setItem(DRAFT_KEY, JSON.stringify(a));
    } catch {}
  }, [a]);

  useEffect(() => {
    const onPreselect = (ev: Event) => {
      const d = (ev as CustomEvent<PreselectDetail>).detail ?? {};
      setA((prev) => ({ ...prev, ...(d.model ? { model: d.model } : {}), ...(d.type ? { type: d.type } : {}) }));
      setSent(false);
      setErrors({});
      // A general "Apply" button keeps the visitor's place; one for a programme shows that programme chosen.
      if (d.model || d.type) setStep(0);
    };
    window.addEventListener(PRESELECT_EVENT, onPreselect);
    return () => window.removeEventListener(PRESELECT_EVENT, onPreselect);
  }, []);

  const set = <K extends keyof PartnerApplication>(k: K, v: PartnerApplication[K]) => {
    setA((prev) => ({ ...prev, [k]: v }));
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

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
    // Move focus to the new step's heading for keyboard and screen-reader users.
    // The new step mounts after the old one has animated out, hence the delay.
    setTimeout(() => panelRef.current?.querySelector<HTMLElement>('[data-step-heading]')?.focus({ preventScroll: true }), reduce ? 0 : 340);
  };

  /** Shows the messages and moves to the first field that needs attention. Returns true when there is one. */
  const showErrors = (e: Errors) => {
    const first = Object.keys(e)[0];
    if (!first) return false;
    setErrors(e);
    requestAnimationFrame(() => panelRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus());
    return true;
  };

  const next = () => {
    if (!showErrors(validateApplication(a, step))) goTo(step + 1);
  };

  const submit = async () => {
    if (sending) return;
    if (showErrors(validateApplication(a, lastStep))) return;
    const all = validateApplication(a);
    if (Object.keys(all).length) {
      // Should not happen (each step is checked), but never send an incomplete application.
      const firstStep = stepWithError(all);
      goTo(firstStep);
      setTimeout(() => setErrors(validateApplication(a, firstStep)), 360);
      return;
    }
    setSending(true);
    setSendError(null);
    try {
      const res = await fetch('/api/partners', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ application: a, hp, startedAt: startedAt.current }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; confirmation?: boolean; error?: string; fields?: Errors };
      if (res.ok && data.ok) {
        setSubmittedEmail(a.email);
        setConfirmed(Boolean(data.confirmation));
        setSent(true);
        setA(emptyApplication);
        try {
          localStorage.removeItem(DRAFT_KEY);
        } catch {}
        scrollToTop();
        setTimeout(() => panelRef.current?.querySelector<HTMLElement>('[data-step-heading]')?.focus({ preventScroll: true }), reduce ? 0 : 340);
        return;
      }
      if (res.status === 422 && data.fields) {
        const f = data.fields;
        goTo(stepWithError(f));
        setTimeout(() => setErrors(f), 360);
        return;
      }
      setSendError(res.status === 429 ? 'rate_limited' : res.status === 503 ? 'not_configured' : 'send_failed');
    } catch {
      setSendError('network');
    } finally {
      setSending(false);
    }
  };

  const startOver = () => {
    setA(emptyApplication);
    setSent(false);
    setSendError(null);
    setStep(0);
    startedAt.current = Date.now();
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {}
  };

  return (
    <div
      ref={rootRef}
      className="grid overflow-hidden rounded-[28px] border border-ink/10 bg-white shadow-[0_40px_80px_-50px_rgba(10,10,11,0.45)] lg:grid-cols-[minmax(0,1fr)_370px] xl:grid-cols-[minmax(0,1fr)_410px]"
    >
      <div className="px-5 pb-7 pt-6 sm:px-9 sm:pb-9 sm:pt-8 xl:px-11">
        {!sent && <Progress step={step} onGoTo={goTo} />}

        <div ref={panelRef} className={cn('relative', !sent && 'mt-8 sm:mt-10')}>
          <AnimatePresence mode="wait" initial={false} custom={dir}>
            <motion.div
              key={sent ? 'sent' : step}
              initial={reduce ? false : { opacity: 0, x: dir * 28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, x: dir * -28 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {sent ? (
                <Sent email={submittedEmail} confirmed={confirmed} onStartOver={startOver} />
              ) : (
                <form
                  noValidate
                  // Slimmer boxes than the shared default: 44px tall, still easy to tap
                  className="[&_input]:py-[9px] [&_select]:py-[9px] [&_textarea]:py-[9px]"
                  onSubmit={(ev) => {
                    ev.preventDefault();
                    if (step < lastStep) next();
                    else submit();
                  }}
                >
                  {/* Honeypot: hidden from people, filled in by bots. The API ignores any application that has it. */}
                  <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
                    <label>
                      Leave this empty
                      <input type="text" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
                    </label>
                  </div>

                  <h3 data-step-heading tabIndex={-1} className="display text-balance text-[1.75rem] font-semibold leading-[1.15] text-ink outline-none sm:text-[2.1rem]">
                    {steps[step].heading}
                  </h3>

                  {step === 0 && (
                    <div className="mt-6 space-y-9">
                      <fieldset>
                        <legend className="sr-only">Programme</legend>
                        <div className="grid gap-3 sm:grid-cols-2">
                          {programmes.map((p, i) => (
                            <ProgrammeOption
                              key={p.id}
                              {...p}
                              checked={a.model === p.id}
                              onChange={() => set('model', p.id)}
                              dataField={i === 0 ? 'model' : undefined}
                              invalid={Boolean(errors.model)}
                            />
                          ))}
                        </div>
                        <FieldError msg={errors.model} />
                      </fieldset>

                      <fieldset>
                        <legend className="text-[17px] font-semibold text-ink">What describes you best?</legend>
                        <div className="mt-3.5 flex flex-wrap gap-2.5">
                          {partnerTypes.map((t, i) => (
                            <Pill
                              key={t.id}
                              large
                              type="radio"
                              name="type"
                              checked={a.type === t.id}
                              onChange={() => set('type', t.id)}
                              dataField={i === 0 ? 'type' : undefined}
                              invalid={Boolean(errors.type)}
                            >
                              {t.label}
                            </Pill>
                          ))}
                        </div>
                        <FieldError msg={errors.type} />
                      </fieldset>
                    </div>
                  )}

                  {step === 1 && (
                    <div className="mt-2 space-y-8">
                      <fieldset>
                        <legend className="text-[17px] text-ink/65">Pick all that apply.</legend>
                        <div className="mt-4 flex flex-wrap gap-2.5">
                          {serviceOptions.map((s, i) => (
                            <Pill
                              key={s}
                              large
                              type="checkbox"
                              name="services"
                              checked={a.services.includes(s)}
                              onChange={() => set('services', a.services.includes(s) ? a.services.filter((x) => x !== s) : [...a.services, s])}
                              dataField={i === 0 ? 'services' : undefined}
                              invalid={Boolean(errors.services)}
                            >
                              {s}
                            </Pill>
                          ))}
                        </div>
                        <FieldError msg={errors.services} />
                      </fieldset>

                      <TextField label="Who are your clients?" optional value={a.clients} onChange={(v) => set('clients', v)} field="clients" placeholder="For example, clinics and retailers in the UK" />

                      <fieldset>
                        <legend className="text-[15px] font-semibold text-ink">
                          How many projects could you bring? <span className="font-normal text-ink/60">(optional)</span>
                        </legend>
                        <div className="mt-3 flex flex-wrap gap-2.5">
                          {volumeOptions.map((v) => (
                            <Pill key={v} large type="radio" name="volume" checked={a.volume === v} onChange={() => set('volume', a.volume === v ? '' : v)}>
                              {v}
                            </Pill>
                          ))}
                        </div>
                      </fieldset>

                      <TextArea
                        label="Is there a client who needs help now?"
                        optional
                        hint="Tell us what they need, or ask us anything."
                        rows={3}
                        value={a.message}
                        onChange={(v) => set('message', v)}
                        field="message"
                      />
                    </div>
                  )}

                  {step === 2 && (
                    <>
                      <Recap a={a} onEdit={goTo} />
                      <div className="mt-6 grid gap-x-5 gap-y-5 sm:grid-cols-2">
                        <TextField label="Your name" required value={a.name} onChange={(v) => set('name', v)} error={errors.name} field="name" autoComplete="name" />
                        <TextField label="Email" required type="email" value={a.email} onChange={(v) => set('email', v)} error={errors.email} field="email" autoComplete="email" inputMode="email" />
                        <Select label="Country" required value={a.country} onChange={(v) => set('country', v)} options={partnerCountries} placeholder="Choose your country" error={errors.country} field="country" autoComplete="country-name" />
                        <TextField label="WhatsApp or phone" optional type="tel" value={a.phone} onChange={(v) => set('phone', v)} field="phone" autoComplete="tel" inputMode="tel" placeholder="With country code" />
                        <TextField label="Company" optional value={a.company} onChange={(v) => set('company', v)} field="company" autoComplete="organization" />
                        <TextField label="Website or LinkedIn" optional value={a.website} onChange={(v) => set('website', v)} field="website" autoComplete="url" inputMode="url" />
                      </div>
                    </>
                  )}

                  {/* Navigation */}
                  <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <button
                      type="submit"
                      disabled={sending}
                      className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-signal-600 px-8 text-[17px] font-semibold text-white transition-colors hover:bg-signal-700 disabled:cursor-wait disabled:opacity-80"
                    >
                      {sending && <Loader2 className="h-5 w-5 animate-spin" aria-hidden />}
                      {sending ? 'Sending…' : step < lastStep ? steps[step].next : 'Send application'}
                    </button>
                    {step > 0 && (
                      <button type="button" onClick={() => goTo(step - 1)} className="inline-flex h-12 items-center justify-center gap-2 rounded-full px-5 text-[16px] font-medium text-ink/70 transition-colors hover:text-ink">
                        <ArrowLeft className="h-4 w-4" aria-hidden />
                        Back
                      </button>
                    )}
                  </div>
                  {step === lastStep && sendError && <SendFailed kind={sendError} a={a} />}
                  <p className="mt-4 text-[15px] leading-relaxed text-ink/60">
                    {step < lastStep ? (
                      'Your answers stay on this device until you send them.'
                    ) : (
                      <>
                        See how we handle your details in our{' '}
                        <a href="/privacy" target="_blank" className="underline underline-offset-4 hover:text-ink">
                          privacy policy
                        </a>
                        .
                      </>
                    )}
                  </p>
                </form>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <SidePanel model={sent ? '' : a.model} sent={sent} />
    </div>
  );
}

/** The four choices on the first step. The programmes read from `models`, so the page and the form always agree. */
const programmes: { id: ModelId; label: string; text: string; earn?: string }[] = [
  ...models.map((m) => ({ id: m.id, label: m.label, text: m.tagline, earn: m.earnHeadline })),
  { id: 'not-sure', label: 'Not sure yet', text: 'We compare all three with you on the intro call.' },
];

function ProgrammeOption({
  label,
  text,
  earn,
  checked,
  onChange,
  dataField,
  invalid,
}: {
  label: string;
  text: string;
  earn?: string;
  checked: boolean;
  onChange: () => void;
  dataField?: string;
  invalid?: boolean;
}) {
  return (
    <label
      className={cn(
        'relative flex cursor-pointer gap-3.5 rounded-2xl border-2 p-4 transition-colors has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-signal/30 sm:p-5',
        checked ? 'border-signal-600 bg-[#FDF1E7]' : invalid ? 'border-signal/50' : 'border-ink/10 hover:border-ink/30',
      )}
    >
      <input type="radio" name="model" checked={checked} onChange={onChange} data-field={dataField} className="sr-only" />
      <span aria-hidden className={cn('mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors', checked ? 'border-signal-600 bg-signal-600 text-white' : 'border-ink/30')}>
        {checked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
      </span>
      <span>
        <span className="block text-[18px] font-bold leading-7 text-ink">{label}</span>
        <span className="block text-pretty text-[16px] leading-snug text-ink/70">{text}</span>
        {earn && (
          <span className="mt-2 block text-[16px] leading-snug text-ink/70">
            You earn: <strong className="font-semibold text-ink">{earn.charAt(0).toLowerCase() + earn.slice(1)}</strong>
          </span>
        )}
      </span>
    </label>
  );
}

function Progress({ step, onGoTo }: { step: number; onGoTo: (step: number) => void }) {
  return (
    <ol className="grid grid-cols-3 gap-2 sm:gap-3" aria-label="Application steps">
      {steps.map((s, i) => {
        const done = i < step;
        const current = i === step;
        return (
          <li key={s.label}>
            <button
              type="button"
              disabled={!done}
              onClick={() => onGoTo(i)}
              aria-current={current ? 'step' : undefined}
              aria-label={`Step ${i + 1} of ${steps.length}: ${s.label}${done ? ', done. Go back to it' : ''}`}
              className="block w-full py-1 text-left disabled:cursor-default"
            >
              <span className="block h-1.5 overflow-hidden rounded-full bg-ink/10">
                <span className={cn('block h-full origin-left rounded-full bg-signal-600 transition-transform duration-500 ease-out', done || current ? 'scale-x-100' : 'scale-x-0')} />
              </span>
              <span className={cn('mt-2.5 flex items-center gap-1.5 text-[14px] sm:text-[16px]', current ? 'font-semibold text-ink' : 'text-ink/60')}>
                {done ? <Check className="h-4 w-4 shrink-0 text-signal-600 max-[380px]:hidden" strokeWidth={2.5} aria-hidden /> : <span aria-hidden className="max-[380px]:hidden">{i + 1}.</span>}
                {s.label}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}

/** One sentence with the earlier answers, so the visitor can check them without an extra step. */
function Recap({ a, onEdit }: { a: PartnerApplication; onEdit: (step: number) => void }) {
  const programme = modelOptions.find((m) => m.id === a.model)?.label;
  const type = partnerTypes.find((t) => t.id === a.type)?.label;
  const more = a.services.length - 1;
  const change = 'font-medium text-signal-600 underline underline-offset-4 hover:text-signal-700';
  return (
    <dl className="mt-5 divide-y divide-ink/10 rounded-2xl bg-paper-200/70 px-5 text-[16px]">
      <div className="flex items-baseline justify-between gap-4 py-3">
        <dt className="sr-only">Programme</dt>
        <dd>
          <strong className="font-semibold">{programme}</strong>, {type}
        </dd>
        <dd>
          <button type="button" onClick={() => onEdit(0)} className={change} aria-label="Change programme">
            Change
          </button>
        </dd>
      </div>
      <div className="flex items-baseline justify-between gap-4 py-3">
        <dt className="sr-only">What your clients need</dt>
        <dd>
          {a.services[0]}
          {more > 0 && ` and ${more} more`}
        </dd>
        <dd>
          <button type="button" onClick={() => onEdit(1)} className={change} aria-label="Change what your clients need">
            Change
          </button>
        </dd>
      </div>
    </dl>
  );
}

const usd = (n: number) => `$${n.toLocaleString('en-US')}`;
const firstYearProjects = commissionExample.filter((r) => r.year === 1);
const firstYearPaid = firstYearProjects.reduce((n, r) => n + r.fee, 0);
const firstYearEarned = firstYearProjects.reduce((n, r) => n + r.earned, 0);

const afterApply: { icon: LucideIcon; text: string }[] = [
  { icon: Mail, text: `We read your application and reply by email or WhatsApp${replyTime ? ` ${replyTime}` : ''}.` },
  { icon: CalendarDays, text: 'If it looks like a good fit, we set up a short intro call.' },
  { icon: FileSignature, text: 'You read the agreement before you introduce anyone.' },
];

/** Beside the form (under it on phones): what the chosen programme pays, what happens next, and other ways to reach us. */
function SidePanel({ model, sent }: { model: ModelId | ''; sent: boolean }) {
  const m = models.find((x) => x.id === model);
  const earn = m
    ? {
        label: `What you earn with ${m.label}`,
        title: m.earnHeadline,
        text: m.earnText,
        note: m.id === 'referral' ? `Example: ${usd(firstYearPaid)} of client projects in the first year pays you ${usd(firstYearEarned)}.` : `How you are paid: ${m.youGetPaid.charAt(0).toLowerCase() + m.youGetPaid.slice(1)}.`,
      }
    : model === 'not-sure'
      ? { label: 'Not sure yet', title: 'We will help you choose', text: 'Tell us about your clients, and we go through the three programmes with you on the intro call.', note: '' }
      : { label: 'What you earn', title: 'Pick a programme to see what it pays', text: '', note: '' };
  const link = 'inline-flex min-h-11 items-center gap-3 text-[17px] font-medium text-white underline-offset-4 hover:underline';

  return (
    <aside className="flex flex-col bg-[#1A0E0A] bg-[radial-gradient(110%_60%_at_100%_100%,#B23A1B_0%,rgba(140,44,20,0.75)_38%,transparent_85%)] px-6 py-8 text-paper sm:px-9 sm:py-10">
      {!sent && (
        <div aria-live="polite" className="border-b border-paper/20 pb-8">
          <motion.div key={earn.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
            <p className="text-[16px] text-paper/75">{earn.label}</p>
            <p className="display mt-2 text-balance text-[2.1rem] font-semibold leading-[1.1]">{earn.title}</p>
            {earn.text && <p className="mt-3 text-pretty text-[17px] leading-relaxed text-paper/90">{earn.text}</p>}
            {earn.note && <p className="mt-3 text-pretty text-[16px] leading-relaxed text-paper/75">{earn.note}</p>}
          </motion.div>
        </div>
      )}

      <div className={cn(!sent && 'pt-8')}>
        <h3 className="text-[18px] font-bold">{sent ? 'What happens next' : 'After you apply'}</h3>
        <ul className="mt-4 space-y-4">
          {afterApply.map(({ icon: Icon, text }) => (
            <li key={text} className="flex gap-3.5 text-[17px] leading-relaxed text-paper/90">
              <Icon className="mt-[3px] h-[22px] w-[22px] shrink-0 text-[#FF9A73]" strokeWidth={1.75} aria-hidden />
              <span className="text-pretty">{text}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto pt-10">
        <h3 className="text-[18px] font-bold">{sent ? 'Have a question?' : 'Prefer to talk first?'}</h3>
        <ul className="mt-2">
          <li>
            <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hi Agentiq BD, I have a question about becoming a partner.')}`} target="_blank" rel="noopener noreferrer" className={link}>
              <MessageCircle className="h-5 w-5" aria-hidden />
              Ask on WhatsApp
            </a>
          </li>
          <li>
            <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className={link}>
              <CalendarDays className="h-5 w-5" aria-hidden />
              Book a call
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}?subject=${encodeURIComponent('Partnership question')}`} className={link}>
              <Mail className="h-5 w-5" aria-hidden />
              {site.email}
            </a>
          </li>
        </ul>
      </div>
    </aside>
  );
}

function SendFailed({ kind, a }: { kind: SendError; a: PartnerApplication }) {
  const text = {
    network: 'We could not reach our server. Check your connection and press Send application again.',
    rate_limited: 'Too many tries in a short time. Please wait a few minutes and try again.',
    not_configured: 'Our form is having a problem right now. You can still send your application in one tap:',
    send_failed: 'Something went wrong on our side. Press Send application to try again, or send it in one tap:',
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
          <a href={applicationMailto(a)} className="inline-flex h-9 items-center gap-2 rounded-full bg-ink px-4 font-medium text-paper transition-colors hover:bg-signal">
            <Mail className="h-4 w-4" />
            Send by email
          </a>
          <a
            href={applicationWhatsApp(a)}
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

function Sent({ email, confirmed, onStartOver }: { email: string; confirmed: boolean; onStartOver: () => void }) {
  return (
    <div className="flex min-h-[340px] flex-col items-start justify-center py-6 lg:min-h-[520px]">
      <motion.span
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        className="flex h-16 w-16 items-center justify-center rounded-full bg-signal-600 text-white"
      >
        <Check className="h-8 w-8" aria-hidden />
      </motion.span>
      <h3 data-step-heading tabIndex={-1} className="display mt-7 text-balance text-[2.2rem] font-semibold leading-[1.1] text-ink outline-none sm:text-[2.8rem]">
        Thank you. We have your application.
      </h3>
      <p className="mt-4 max-w-[32em] text-pretty text-[18px] leading-relaxed text-ink/75">
        {confirmed ? `We have sent a confirmation to ${email}. ` : `We will reply to ${email}. `}
        There is nothing else you need to do.
      </p>
      <button type="button" onClick={onStartOver} className="mt-8 min-h-11 text-[16px] font-medium text-ink/70 underline underline-offset-4 hover:text-ink">
        Send another application
      </button>
    </div>
  );
}

/** "Apply as …" button: preselects the form and scrolls to it. */
export function ApplyAsButton({ detail, children, className }: { detail: PreselectDetail; children: ReactNode; className?: string }) {
  return (
    <a
      href="#apply"
      onClick={(ev) => {
        window.dispatchEvent(new CustomEvent<PreselectDetail>(PRESELECT_EVENT, { detail }));
        const target = document.getElementById('apply');
        if (!target) return;
        // Scroll ourselves: a plain #apply link does nothing when the URL already ends in #apply.
        ev.preventDefault();
        target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        history.replaceState(null, '', '#apply');
      }}
      className={className}
    >
      {children}
    </a>
  );
}
