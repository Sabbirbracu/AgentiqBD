import Image from 'next/image';
import { ArrowDown, ArrowRight, Check, User, X } from 'lucide-react';
import type { Block, BlogPhoto, VisualSource } from '@/lib/blog';
import { cn } from '@/lib/utils';

/**
 * Data-driven charts, diagrams and infographics for blog articles. Plain HTML (no chart library), so they stay sharp,
 * readable on phones and visible to search engines. One accent colour marks the point of the chart; everything else is
 * grey, and every value is written out, so nothing depends on colour or hover.
 */

type Of<T extends Block['type']> = Extract<Block, { type: T }>;

const hotFill = 'bg-signal';
const restFill = 'bg-ink-300/70';

function Frame({ kind, title, note, source, children }: { kind: string; title: string; note?: string; source?: VisualSource; children: React.ReactNode }) {
  return (
    <figure className="my-12 rounded-[22px] border border-ink/10 bg-paper-50 p-5 sm:p-7">
      <figcaption>
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-signal-600">{kind}</span>
        <span className="mt-1.5 block text-balance text-[18px] font-bold leading-snug tracking-[-0.01em] text-ink sm:text-[20px]">{title}</span>
      </figcaption>
      <div className="mt-6">{children}</div>
      {(note || source) && (
        <p className="mt-6 border-t border-ink/[0.08] pt-4 text-[13.5px] leading-relaxed text-ink/60">
          {note}
          {source && (
            <>
              {note ? ' ' : ''}Source:{' '}
              <a href={source.href} target="_blank" rel="noopener noreferrer" className="underline decoration-signal/50 underline-offset-4 hover:text-signal-600">
                {source.label}
              </a>
              .
            </>
          )}
        </p>
      )}
    </figure>
  );
}

export function PhotoCredit({ photo }: { photo: BlogPhoto }) {
  return (
    <>
      Photo:{' '}
      <a href={photo.creditUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-ink/25 underline-offset-4 hover:text-ink">
        {photo.credit}
      </a>{' '}
      / {photo.source}
    </>
  );
}

export function PhotoBlock({ b }: { b: Of<'photo'> }) {
  return (
    <figure className="my-12">
      <Image
        src={b.photo.src}
        alt={b.photo.alt}
        width={b.photo.width}
        height={b.photo.height}
        sizes="(min-width: 1280px) 720px, 100vw"
        className="aspect-[16/10] w-full rounded-2xl border border-ink/10 object-cover"
      />
      <figcaption className="mt-3 text-[13.5px] leading-relaxed text-ink/55">
        {b.caption ? `${b.caption} ` : ''}
        <PhotoCredit photo={b.photo} />
      </figcaption>
    </figure>
  );
}

export function BarsBlock({ b }: { b: Of<'bars'> }) {
  const max = Math.max(...b.items.map((i) => i.value));
  return (
    <Frame kind="Chart" title={b.title} note={b.note} source={b.source}>
      <ul className="space-y-1">
        {b.items.map((i) => (
          <li key={i.label} className="-mx-2 rounded-lg px-2 py-1.5 transition-colors hover:bg-ink/[0.03] sm:grid sm:grid-cols-[200px_minmax(0,1fr)] sm:items-center sm:gap-4">
            <span className={cn('block text-[14.5px] leading-snug', i.hot ? 'font-semibold text-ink' : 'text-ink/75')}>{i.label}</span>
            <span className="mt-1.5 flex items-center gap-2.5 border-l border-ink/20 sm:mt-0">
              {/* 80% leaves room for the value beside the longest bar */}
              <span className={cn('h-5 shrink-0 rounded-r-[4px]', i.hot ? hotFill : restFill)} style={{ width: `${Math.max((i.value / max) * 80, 0.8)}%` }} />
              <span className={cn('whitespace-nowrap text-[14.5px]', i.hot ? 'font-bold text-ink' : 'font-medium text-ink/75')}>
                {b.prefix}
                {i.value.toLocaleString('en-US')}
                {b.unit}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

export function StatsBlock({ b }: { b: Of<'stats'> }) {
  return (
    <Frame kind="Infographic" title={b.title} note={b.note} source={b.source}>
      <ul className={cn('grid gap-3', b.items.length === 4 ? 'sm:grid-cols-2' : b.items.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2')}>
        {b.items.map((i) => (
          <li key={i.label} className="rounded-2xl border border-ink/10 bg-white p-5">
            <p className="text-[36px] font-bold leading-none tracking-[-0.03em] text-ink">{i.value}</p>
            <span aria-hidden className="mt-3.5 block h-[3px] w-8 rounded-full bg-signal" />
            <p className="mt-3 text-[14.5px] leading-snug text-ink/70">{i.label}</p>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

export function FlowBlock({ b }: { b: Of<'flow'> }) {
  // Up to 4 nodes fit one row on desktop; more read better as a vertical chain.
  const row = b.nodes.length <= 4;
  return (
    <Frame kind="Diagram" title={b.title} note={b.note} source={b.source}>
      <ol className={cn('flex flex-col', row && 'sm:flex-row sm:items-stretch')}>
        {b.nodes.map((n, i) => (
          // The 24px basis is the arrow's width, so the first box (no arrow) is not wider than the rest.
          <li key={n.title} className={cn('flex flex-col', row && 'sm:min-w-0 sm:flex-row', row && (i ? 'sm:flex-[1_1_24px]' : 'sm:flex-[1_1_0px]'))}>
            {i > 0 && (
              <span aria-hidden className={cn('flex h-8 items-center justify-center text-signal', row && 'sm:h-auto sm:w-6 sm:shrink-0')}>
                <ArrowDown className={cn('h-4 w-4', row && 'sm:hidden')} />
                {row && <ArrowRight className="hidden h-4 w-4 sm:block" />}
              </span>
            )}
            <div className={cn('min-w-0 flex-1 rounded-2xl border p-4 [overflow-wrap:break-word]', n.hot ? 'border-ink bg-ink text-paper' : 'border-ink/10 bg-white', !row && 'sm:grid sm:grid-cols-[190px_minmax(0,1fr)] sm:gap-5')}>
              <p className="text-[15px] font-bold leading-snug">
                <span className={cn('mr-2 font-mono text-[12px]', n.hot ? 'text-signal-300' : 'text-signal-600')}>{i + 1}</span>
                {n.title}
              </p>
              <p className={cn('mt-1.5 text-[14px] leading-snug', n.hot ? 'text-paper/75' : 'text-ink/65', !row && 'sm:mt-0')}>{n.text}</p>
            </div>
          </li>
        ))}
      </ol>
      {b.outcomes && (
        <>
          <span aria-hidden className="mx-auto block h-6 w-px bg-signal/60" />
          <ul className={cn('grid gap-3 rounded-2xl border border-dashed border-signal/50 p-3', b.outcomes.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2')}>
            {b.outcomes.map((o) => (
              <li key={o.when} className={cn('rounded-xl border bg-white p-4', o.hot ? 'border-signal' : 'border-ink/10')}>
                <p className="text-[13px] font-semibold leading-snug text-signal-600">{o.when}</p>
                <p className="mt-1.5 text-[14.5px] leading-snug text-ink/80">{o.then}</p>
              </li>
            ))}
          </ul>
        </>
      )}
    </Frame>
  );
}

export function TimelineBlock({ b }: { b: Of<'timeline'> }) {
  const pct = (n: number) => `${(n / b.total) * 100}%`;
  return (
    <Frame kind="Timeline" title={b.title} note={b.note} source={b.source}>
      <ol className="space-y-3 sm:space-y-2">
        {b.rows.map((r) => (
          <li key={r.label} className="sm:grid sm:grid-cols-[230px_minmax(0,1fr)] sm:items-center sm:gap-4">
            <span className="flex items-baseline justify-between gap-3 text-[14px] leading-snug">
              <span className={r.hot ? 'font-semibold text-ink' : 'text-ink/75'}>{r.label}</span>
              <span className="shrink-0 font-mono text-[12px] tabular-nums text-ink/55">
                {r.start}–{r.end}
              </span>
            </span>
            <span className="relative mt-1.5 block h-5 sm:mt-0">
              {b.ticks.map((t) => (
                <span key={t} aria-hidden className="absolute -inset-y-1 w-px bg-ink/[0.09]" style={{ left: pct(t) }} />
              ))}
              <span className={cn('absolute inset-y-0 rounded-[4px]', r.hot ? hotFill : restFill)} style={{ left: pct(r.start), width: pct(r.end - r.start) }} />
            </span>
          </li>
        ))}
      </ol>
      <div aria-hidden className="mt-2 sm:grid sm:grid-cols-[230px_minmax(0,1fr)] sm:gap-4">
        <span className="hidden sm:block" />
        <span className="relative block h-5 font-mono text-[11.5px] text-ink/55">
          {b.ticks.map((t, i) => (
            <span key={t} className={cn('absolute', i === 0 ? '' : i === b.ticks.length - 1 ? '-translate-x-full' : '-translate-x-1/2')} style={{ left: pct(t) }}>
              {t}
            </span>
          ))}
        </span>
      </div>
      <p className="text-right font-mono text-[11.5px] text-ink/55">{b.unit}</p>
    </Frame>
  );
}

export function MatrixBlock({ b }: { b: Of<'matrix'> }) {
  return (
    <Frame kind="Matrix" title={b.title} note={b.note} source={b.source}>
      <p className="mb-2 text-[12.5px] font-medium text-ink/60">↑ {b.y[1]}</p>
      <div className="relative aspect-[5/4] w-full rounded-xl border border-ink/15 bg-white sm:aspect-[16/10]">
        <span aria-hidden className="absolute left-0 top-0 h-1/2 w-1/2 rounded-tl-xl bg-signal/[0.07]" />
        <span aria-hidden className="absolute inset-y-0 left-1/2 w-px bg-ink/10" />
        <span aria-hidden className="absolute inset-x-0 top-1/2 h-px bg-ink/10" />
        <span className="absolute left-3 top-2.5 text-[12.5px] font-semibold text-signal-600">{b.quadrant}</span>
        {b.points.map((p, i) => (
          <span
            key={p.label}
            title={p.label}
            className={cn(
              'absolute flex h-7 w-7 -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full text-[12.5px] font-bold text-white ring-2 ring-white',
              p.hot ? 'bg-signal-600' : 'bg-ink-400',
            )}
            style={{ left: `${p.x}%`, bottom: `${p.y}%` }}
          >
            {i + 1}
          </span>
        ))}
      </div>
      <div className="mt-2 flex justify-between gap-4 text-[12.5px] font-medium text-ink/60">
        <span>
          {b.x[0]} · {b.y[0]}
        </span>
        <span className="text-right">{b.x[1]} →</span>
      </div>
      <ol className="mt-5 grid gap-x-6 gap-y-2 sm:grid-cols-2">
        {b.points.map((p, i) => (
          <li key={p.label} className="flex items-center gap-2.5 text-[14.5px] text-ink/80">
            <span className={cn('flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[12px] font-bold text-white', p.hot ? 'bg-signal-600' : 'bg-ink-400')}>{i + 1}</span>
            {p.label}
          </li>
        ))}
      </ol>
    </Frame>
  );
}

export function CompareBlock({ b }: { b: Of<'compare'> }) {
  const cols = [
    { ...b.left, good: false },
    { ...b.right, good: true },
  ];
  return (
    <Frame kind="Infographic" title={b.title} note={b.note} source={b.source}>
      <div className="grid gap-3 sm:grid-cols-2">
        {cols.map((c) => (
          <div key={c.title} className={cn('rounded-2xl border p-5', c.good ? 'border-ink bg-ink text-paper' : 'border-ink/10 bg-white')}>
            <p className="text-[16px] font-bold">{c.title}</p>
            <ul className="mt-4 space-y-3">
              {c.items.map((i) => (
                <li key={i} className={cn('flex gap-2.5 text-[14.5px] leading-snug', c.good ? 'text-paper/85' : 'text-ink/70')}>
                  {c.good ? (
                    <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-signal-300" strokeWidth={3} />
                  ) : b.leftIs === 'human' ? (
                    <User aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-signal-600" strokeWidth={2.5} />
                  ) : (
                    <X aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-ink/40" strokeWidth={3} />
                  )}
                  <span>{i}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Frame>
  );
}
