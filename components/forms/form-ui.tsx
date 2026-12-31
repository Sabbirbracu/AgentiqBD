'use client';

import { Check, ChevronDown } from 'lucide-react';
import { useId, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * Form building blocks shared by the multi-step forms (partner application, audit booking).
 * `dataField` / `field` become a `data-field` attribute so a form can focus the first invalid field.
 */

export function ChoiceCard({
  name,
  checked,
  onChange,
  children,
  dataField,
  invalid,
  className,
}: {
  name: string;
  checked: boolean;
  onChange: () => void;
  children: ReactNode;
  dataField?: string;
  invalid?: boolean;
  className?: string;
}) {
  return (
    <label
      className={cn(
        'relative flex cursor-pointer items-center gap-3.5 rounded-2xl border p-3.5 transition-all has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-signal/50',
        checked ? 'border-signal bg-signal/[0.06]' : invalid ? 'border-signal/50 bg-white' : 'border-ink/10 bg-white hover:border-ink/25',
        className,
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

export function Pill({
  type,
  name,
  checked,
  onChange,
  children,
  dataField,
  invalid,
  large,
}: {
  type: 'radio' | 'checkbox';
  name: string;
  checked: boolean;
  onChange: () => void;
  children: ReactNode;
  dataField?: string;
  invalid?: boolean;
  /** Bigger text and a 44px touch area on phones. */
  large?: boolean;
}) {
  return (
    <label
      className={cn(
        'inline-flex cursor-pointer select-none items-center gap-1.5 rounded-full border font-medium',
        large ? 'min-h-11 px-[18px] py-1.5 text-[16px] sm:min-h-10' : 'px-4 py-2 text-sm',
        'transition-all has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-signal/50',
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

export const inputCls = (error?: string) =>
  cn(
    'mt-2 block w-full rounded-xl border bg-paper/60 px-4 py-3 text-base text-ink outline-none transition-colors placeholder:text-ink/50 focus:border-ink/40 focus:bg-white focus:ring-4 focus:ring-signal/10',
    error ? 'border-signal' : 'border-ink/15',
  );

export function Label({ id, label, required, optional }: { id: string; label: string; required?: boolean; optional?: boolean }) {
  return (
    <label htmlFor={id} className="text-[15px] font-semibold text-ink">
      {label}
      {required && <span className="text-signal"> *</span>}
      {optional && <span className="font-normal text-ink/60"> (optional)</span>}
    </label>
  );
}

export function TextField({
  label,
  value,
  onChange,
  error,
  required,
  optional,
  field,
  type = 'text',
  className,
  hint,
  maxLength = 200,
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
  className?: string;
  hint?: string;
  maxLength?: number;
  autoComplete?: string;
  inputMode?: 'email' | 'tel' | 'url' | 'text';
  placeholder?: string;
  min?: string;
}) {
  const id = useId();
  return (
    <div className={className}>
      <Label id={id} label={label} required={required} optional={optional} />
      {hint && <p className="mt-1 text-sm text-ink/55">{hint}</p>}
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? `${id}-err` : undefined}
        data-field={field}
        maxLength={maxLength}
        className={inputCls(error)}
        {...rest}
      />
      <FieldError id={`${id}-err`} msg={error} />
    </div>
  );
}

export function Select({
  label,
  value,
  onChange,
  options,
  placeholder,
  error,
  required,
  optional,
  field,
  hint,
  className,
  autoComplete,
  inline,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  /** Plain strings, or groups shown as <optgroup> (e.g. a pinned first choice above the full list). */
  options: (string | { group: string; items: string[] })[];
  placeholder: string;
  error?: string;
  required?: boolean;
  optional?: boolean;
  field: string;
  hint?: string;
  className?: string;
  autoComplete?: string;
  /** Label beside the box instead of above it, from tablet width up. */
  inline?: boolean;
}) {
  const id = useId();
  const opt = (o: string) => (
    <option key={o} value={o}>
      {o}
    </option>
  );
  return (
    <div className={cn(inline && 'sm:grid sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center sm:gap-x-5 sm:[&>p]:col-start-2', className)}>
      <Label id={id} label={label} required={required} optional={optional} />
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? `${id}-err` : hint ? `${id}-hint` : undefined}
          data-field={field}
          autoComplete={autoComplete}
          className={cn(inputCls(error), 'cursor-pointer appearance-none pr-11', inline && 'sm:mt-0', !value && 'text-ink/50')}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((o) =>
            typeof o === 'string' ? (
              opt(o)
            ) : (
              <optgroup key={o.group} label={o.group}>
                {o.items.map(opt)}
              </optgroup>
            ),
          )}
        </select>
        <ChevronDown aria-hidden className={cn('pointer-events-none absolute right-4 top-1/2 mt-1 h-4 w-4 -translate-y-1/2 text-ink/45', inline && 'sm:mt-0')} />
      </div>
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-2 text-sm text-ink/55">
          {hint}
        </p>
      )}
      <FieldError id={`${id}-err`} msg={error} />
    </div>
  );
}

export function TextArea({
  label,
  value,
  onChange,
  optional,
  required,
  error,
  field,
  placeholder,
  hint,
  max = 800,
  rows = 4,
  className,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  optional?: boolean;
  required?: boolean;
  error?: string;
  field: string;
  placeholder?: string;
  hint?: string;
  max?: number;
  rows?: number;
  className?: string;
}) {
  const id = useId();
  return (
    <div className={className}>
      <Label id={id} label={label} optional={optional} required={required} />
      {hint && <p className="mt-1 text-sm text-ink/55">{hint}</p>}
      <textarea
        id={id}
        rows={rows}
        value={value}
        maxLength={max}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? `${id}-err` : undefined}
        data-field={field}
        placeholder={placeholder}
        className={cn(inputCls(error), 'resize-y')}
      />
      <div className="mt-1 flex items-start justify-between gap-3">
        <FieldError id={`${id}-err`} msg={error} className="mt-0" />
        <p className="ml-auto shrink-0 font-mono text-[11px] text-ink/40">
          {value.length}/{max}
        </p>
      </div>
    </div>
  );
}

export function FieldError({ msg, id, className }: { msg?: string; id?: string; className?: string }) {
  if (!msg) return null;
  return (
    <p id={id} role="alert" className={cn('mt-2 text-sm font-medium text-signal-600', className)}>
      {msg}
    </p>
  );
}
