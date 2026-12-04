'use client';

import {
  ArrowLeft,
  ArrowRight,
  Building2,
  AlertCircle,
  Check,
  Cpu,
  Loader2,
  Handshake,
  Lightbulb,
  Mail,
  MessageCircle,
  PencilLine,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import {
  applicationMailto,
  applicationWhatsApp,
  emptyApplication,
  modelOptions,
  partnerTypes,
  replyTime,
  serviceOptions,
  validateApplication,
  volumeOptions,
  type ApplicationErrors,
  type ModelId,
  type PartnerApplication,
  type PartnerTypeId,
} from '@/lib/partners';
import { cn } from '@/lib/utils';

const DRAFT_KEY = 'agentiq:partner-application';
/** Fired by "Apply as …" buttons elsewhere on the page to preselect a model or partner type. */
export const PRESELECT_EVENT = 'agentiq:partner-preselect';
export type PreselectDetail = { model?: ModelId; type?: PartnerTypeId };

const typeIcons: Record<PartnerTypeId, LucideIcon> = {
  agency: Building2,
  consultant: Lightbulb,
  technology: Cpu,
  referral: Handshake,
  other: Sparkles,
};

const stepsMeta = [
  { title: 'Partnership', hint: 'How you want to work with us' },
  { title: 'About you', hint: 'So we know who to reply to' },
  { title: 'Your clients', hint: 'What they ask for' },
  { title: 'Review & submit', hint: 'Check your answers and submit' },
];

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
  const startedAt = useRef(0);
  const loaded = useRef(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // Restore a saved draft, so a visitor who leaves to check something does not lose their answers.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (raw) setA({ ...emptyApplication, ...JSON.parse(raw) });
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
      setStep(0);
      setErrors({});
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

  const next = () => {
    const e = validateApplication(a, step);
    if (Object.keys(e).length) {
      setErrors(e);
      const first = Object.keys(e)[0];
      requestAnimationFrame(() => panelRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus());
      return;
    }
    goTo(step + 1);
  };

  const submit = async () => {
    if (sending) return;
    const all = validateApplication(a);
    if (Object.keys(all).length) {
      // Should not happen (each step is checked), but never send an incomplete application.
      const firstStep = all.type || all.model ? 0 : all.name || all.email || all.country ? 1 : 2;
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
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: Errors };
      if (res.ok && data.ok) {
        setSubmittedEmail(a.email);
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
        goTo(f.type || f.model ? 0 : f.name || f.email || f.country ? 1 : 2);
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

  const progress = sent ? 100 : (step / (stepsMeta.length - 1)) * 100;

  return (
    <div ref={rootRef} className="overflow-hidden rounded-[28px] border border-ink/10 bg-white shadow-[0_40px_80px_-50px_rgba(10,10,11,0.45)]">
      {/* Progress */}
      <div className="border-b border-ink/10 px-5 pb-5 pt-6 sm:px-8">
        <ol className="grid grid-cols-4 gap-2" aria-label="Application steps">
          {stepsMeta.map((s, i) => {
            const done = sent || i < step;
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
                  <span className={cn('hidden truncate text-sm font-medium sm:block', current ? 'text-ink' : 'text-ink/50')}>{s.title}</span>
                </button>
              </li>
            );
          })}
        </ol>
        <div className="mt-4 h-1 overflow-hidden rounded-full bg-paper-200">
          <motion.div className="h-full rounded-full bg-signal" animate={{ width: `${progress}%` }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} />
        </div>
        <p className="mt-3 text-sm text-ink/50 sm:hidden" aria-live="polite">
          Step {Math.min(step + 1, 4)} of 4 · {stepsMeta[step].title}
        </p>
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
              <Sent email={submittedEmail} onStartOver={startOver} />
            ) : (
              <form
                noValidate
                onSubmit={(ev) => {
                  ev.preventDefault();
                  if (step < 3) next();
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
                <StepHeading index={step} />

                {step === 0 && (
                  <div className="mt-7 space-y-8">
                    <fieldset>
                      <legend className="text-[15px] font-semibold text-ink">I am a…</legend>
                      <div className="mt-3 grid gap-2.5 sm:grid-cols-2" role="radiogroup">
                        {partnerTypes.map((t, i) => {
                          const Icon = typeIcons[t.id];
                          const on = a.type === t.id;
                          return (
                            <ChoiceCard
                              key={t.id}
                              name="type"
                              checked={on}
                              onChange={() => set('type', t.id)}
                              dataField={i === 0 ? 'type' : undefined}
                              invalid={Boolean(errors.type)}
                            >
                              <span className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors', on ? 'bg-signal text-paper' : 'bg-paper-200 text-ink/70')}>
                                <Icon className="h-5 w-5" />
                              </span>
                              <span className="font-medium">{t.label}</span>
                            </ChoiceCard>
                          );
                        })}
                      </div>
                      <FieldError msg={errors.type} />
                    </fieldset>

                    <fieldset>
                      <legend className="text-[15px] font-semibold text-ink">I would like to…</legend>
                      <p className="mt-1 text-sm text-ink/55">You can change this later. It just helps us prepare for the call.</p>
                      <div className="mt-3 flex flex-wrap gap-2" role="radiogroup">
                        {modelOptions.map((m, i) => (
                          <Pill
                            key={m.id}
                            type="radio"
                            name="model"
                            checked={a.model === m.id}
                            onChange={() => set('model', m.id)}
                            dataField={i === 0 ? 'model' : undefined}
                            invalid={Boolean(errors.model)}
                          >
                            {m.label}
                          </Pill>
                        ))}
                      </div>
                      <FieldError msg={errors.model} />
                    </fieldset>
                  </div>
                )}

                {step === 1 && (
                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <TextField label="Your name" required value={a.name} onChange={(v) => set('name', v)} error={errors.name} field="name" autoComplete="name" />
                    <TextField label="Company" optional value={a.company} onChange={(v) => set('company', v)} field="company" autoComplete="organization" />
                    <TextField label="Work email" required type="email" value={a.email} onChange={(v) => set('email', v)} error={errors.email} field="email" autoComplete="email" inputMode="email" />
                    <TextField label="Phone / WhatsApp" optional type="tel" value={a.phone} onChange={(v) => set('phone', v)} field="phone" autoComplete="tel" inputMode="tel" placeholder="+880 …" />
                    <TextField label="Country" required value={a.country} onChange={(v) => set('country', v)} error={errors.country} field="country" autoComplete="country-name" />
                    <TextField label="Website or LinkedIn" optional value={a.website} onChange={(v) => set('website', v)} field="website" autoComplete="url" inputMode="url" placeholder="https://" />
                  </div>
                )}

                {step === 2 && (
                  <div className="mt-7 space-y-7">
                    <fieldset>
                      <legend className="text-[15px] font-semibold text-ink">What do your clients ask for?</legend>
                      <p className="mt-1 text-sm text-ink/55">Pick all that apply.</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {serviceOptions.map((s, i) => (
                          <Pill
                            key={s}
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

                    <TextField
                      label="Who are your clients?"
                      optional
                      value={a.clients}
                      onChange={(v) => set('clients', v)}
                      field="clients"
                      placeholder="e.g. clinics and retailers in the UK, garment factories in Dhaka"
                    />

                    <fieldset>
                      <legend className="text-[15px] font-semibold text-ink">
                        How many projects could you bring? <span className="font-normal text-ink/45">(optional)</span>
                      </legend>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {volumeOptions.map((v) => (
                          <Pill key={v} type="radio" name="volume" checked={a.volume === v} onChange={() => set('volume', a.volume === v ? '' : v)}>
                            {v}
                          </Pill>
                        ))}
                      </div>
                    </fieldset>

                    <TextArea
                      label="Anything else we should know?"
                      optional
                      value={a.message}
                      onChange={(v) => set('message', v)}
                      field="message"
                      placeholder="A client request you have right now, how you like to work, questions for us…"
                    />
                  </div>
                )}

                {step === 3 && <Review a={a} onEdit={goTo} />}

                {/* Navigation */}
                <div className="mt-9 flex flex-col-reverse gap-3 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  {step > 0 ? (
                    <button type="button" onClick={() => goTo(step - 1)} className="inline-flex h-12 items-center justify-center gap-2 rounded-full px-5 text-[15px] font-medium text-ink/65 transition-colors hover:text-ink">
                      <ArrowLeft className="h-4 w-4" />
                      Back
                    </button>
                  ) : (
                    <p className="text-sm text-ink/45">Your answers are saved on this device as you go.</p>
                  )}

                  {step < 3 ? (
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
                          Submitting…
                        </>
                      ) : (
                        <>
                          Submit application
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </>
                      )}
                    </button>
                  )}
                </div>
                {step === 3 && !sendError && (
                  <p className="mt-4 text-sm leading-relaxed text-ink/50 sm:text-right">
                    One click and it’s with our team. We’ll reply to <span className="font-medium text-ink/70">{a.email}</span>.
                  </p>
                )}
                {step === 3 && sendError && <SendFailed kind={sendError} a={a} />}
              </form>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function StepHeading({ index }: { index: number }) {
  const s = stepsMeta[index];
  return (
    <div>
      <p className="eyebrow text-signal">
        Step {index + 1} of {stepsMeta.length}
      </p>
      <h3 data-step-heading tabIndex={-1} className="display mt-2 text-2xl font-semibold text-ink outline-none sm:text-3xl">
        {index === 0 && 'How would you like to partner?'}
        {index === 1 && 'Tell us about you'}
        {index === 2 && 'Tell us about your clients'}
        {index === 3 && 'Check your application'}
      </h3>
      <p className="mt-1.5 text-ink/55">{s.hint}.</p>
    </div>
  );
}

function ChoiceCard({
  name,
  checked,
  onChange,
  children,
  dataField,
  invalid,
}: {
  name: string;
  checked: boolean;
  onChange: () => void;
  children: ReactNode;
  dataField?: string;
  invalid?: boolean;
}) {
  return (
    <label
      className={cn(
        'relative flex cursor-pointer items-center gap-3.5 rounded-2xl border p-3.5 transition-all has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-signal/50',
        checked ? 'border-signal bg-signal/[0.06]' : invalid ? 'border-signal/50 bg-white' : 'border-ink/10 bg-white hover:border-ink/25',
      )}
    >
      <input type="radio" name={name} checked={checked} onChange={onChange} data-field={dataField} className="sr-only" />
      {children}
      <span className={cn('ml-auto flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors', checked ? 'border-signal bg-signal text-paper' : 'border-ink/20')}>
        {checked && <Check className="h-3 w-3" />}
      </span>
    </label>
  );
}

function Pill({
  type,
  name,
  checked,
  onChange,
  children,
  dataField,
  invalid,
}: {
  type: 'radio' | 'checkbox';
  name: string;
  checked: boolean;
  onChange: () => void;
  children: ReactNode;
  dataField?: string;
  invalid?: boolean;
}) {
  return (
    <label
      className={cn(
        'inline-flex cursor-pointer select-none items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-all has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-signal/50',
        checked ? 'border-ink bg-ink text-paper' : invalid ? 'border-signal/50 text-ink/75' : 'border-ink/15 text-ink/75 hover:border-ink/35',
      )}
    >
      <input
        type="checkbox"
        role={type === 'radio' ? 'radio' : undefined}
        aria-checked={checked}
        name={name}
        checked={checked}
        onChange={onChange}
        data-field={dataField}
        className="sr-only"
      />
      {checked && <Check className="h-3.5 w-3.5" />}
      {children}
    </label>
  );
}

const inputCls = (error?: string) =>
  cn(
    'mt-2 block w-full rounded-xl border bg-paper/60 px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-ink/40 focus:bg-white focus:ring-4 focus:ring-signal/10',
    error ? 'border-signal' : 'border-ink/15',
  );

function Label({ id, label, required, optional }: { id: string; label: string; required?: boolean; optional?: boolean }) {
  return (
    <label htmlFor={id} className="text-[15px] font-semibold text-ink">
      {label}
      {required && <span className="text-signal"> *</span>}
      {optional && <span className="font-normal text-ink/45"> (optional)</span>}
    </label>
  );
}

function TextField({
  label,
  value,
  onChange,
  error,
  required,
  optional,
  field,
  type = 'text',
  ...rest
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  required?: boolean;
  optional?: boolean;
  field: string;
  type?: string;
  autoComplete?: string;
  inputMode?: 'email' | 'tel' | 'url' | 'text';
  placeholder?: string;
}) {
  const id = useId();
  return (
    <div className={field === 'clients' ? 'sm:col-span-2' : undefined}>
      <Label id={id} label={label} required={required} optional={optional} />
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? `${id}-err` : undefined}
        data-field={field}
        maxLength={200}
        className={inputCls(error)}
        {...rest}
      />
      <FieldError id={`${id}-err`} msg={error} />
    </div>
  );
}

function TextArea({ label, value, onChange, optional, field, placeholder }: { label: string; value: string; onChange: (v: string) => void; optional?: boolean; field: string; placeholder?: string }) {
  const id = useId();
  const max = 800;
  return (
    <div>
      <Label id={id} label={label} optional={optional} />
      <textarea id={id} rows={4} value={value} maxLength={max} onChange={(e) => onChange(e.target.value)} data-field={field} placeholder={placeholder} className={cn(inputCls(), 'resize-y')} />
      <p className="mt-1 text-right font-mono text-[11px] text-ink/40">
        {value.length}/{max}
      </p>
    </div>
  );
}

function FieldError({ msg, id }: { msg?: string; id?: string }) {
  if (!msg) return null;
  return (
    <p id={id} role="alert" className="mt-2 text-sm font-medium text-signal-600">
      {msg}
    </p>
  );
}

function Review({ a, onEdit }: { a: PartnerApplication; onEdit: (step: number) => void }) {
  const type = partnerTypes.find((t) => t.id === a.type)?.label;
  const model = modelOptions.find((m) => m.id === a.model)?.label;
  const groups: { step: number; title: string; rows: [string, string][] }[] = [
    { step: 0, title: 'Partnership', rows: [['Partner type', type ?? ''], ['Model', model ?? '']] },
    {
      step: 1,
      title: 'About you',
      rows: [
        ['Name', a.name],
        ['Company', a.company],
        ['Email', a.email],
        ['Phone / WhatsApp', a.phone],
        ['Country', a.country],
        ['Website', a.website],
      ],
    },
    {
      step: 2,
      title: 'Your clients',
      rows: [
        ['Services', a.services.join(', ')],
        ['Clients', a.clients],
        ['Projects', a.volume],
        ['Message', a.message],
      ],
    },
  ];
  return (
    <div className="mt-7 space-y-4">
      {groups.map((g) => (
        <div key={g.title} className="rounded-2xl border border-ink/10 bg-paper/50 p-5">
          <div className="flex items-center justify-between gap-3">
            <p className="eyebrow text-ink/50">{g.title}</p>
            <button type="button" onClick={() => onEdit(g.step)} className="inline-flex items-center gap-1.5 text-sm font-medium text-ink/60 transition-colors hover:text-signal">
              <PencilLine className="h-3.5 w-3.5" />
              Edit
            </button>
          </div>
          <dl className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-[150px_1fr]">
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
    </div>
  );
}

function SendFailed({ kind, a }: { kind: SendError; a: PartnerApplication }) {
  const text = {
    network: 'We could not reach our server. Check your connection and press Submit again.',
    rate_limited: 'Too many tries in a short time. Please wait a few minutes and try again.',
    not_configured: 'Our form is having a problem right now. You can still send your application in one tap:',
    send_failed: 'Something went wrong on our side. Press Submit to try again, or send it in one tap:',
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

function Sent({ email, onStartOver }: { email: string; onStartOver: () => void }) {
  const next = [
    { title: 'We read it', text: 'A real person on our team reviews every application.' },
    { title: 'We reply', text: email ? `By email to ${email}${replyTime ? `, ${replyTime}` : ''}.` : `By email${replyTime ? `, ${replyTime}` : ''}.` },
    { title: 'Intro call', text: 'If it’s a fit, we set up a short call to plan your first project.' },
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
        Application received. Thank you!
      </h3>
      <p className="mx-auto mt-3 max-w-md text-pretty leading-relaxed text-ink/65">
        It’s with our team now. There is nothing else you need to do.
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

      <button type="button" onClick={onStartOver} className="mt-8 text-sm font-medium text-ink/60 underline-offset-4 hover:text-ink hover:underline">
        Submit another application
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
