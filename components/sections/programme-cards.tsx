'use client';

import { ArrowLeft, Building2, Code2, RotateCw, UserRound, type LucideIcon } from 'lucide-react';
import { Fragment, useRef, useState } from 'react';
import { ApplyAsButton } from '@/components/sections/partner-apply';
import { Reveal } from '@/components/ui/reveal';
import { models } from '@/lib/partners';
import { cn } from '@/lib/utils';

type Model = (typeof models)[number];

/** The three programmes as cards. The front helps to choose, "View details" turns the card over to show how it works. */
export function ProgrammeCards() {
  return (
    <ul className="grid gap-5 lg:grid-cols-3 xl:gap-6">
      {models.map((m, i) => (
        <Reveal as="li" key={m.id} delay={i * 0.08}>
          <FlipCard m={m} />
        </Reveal>
      ))}
    </ul>
  );
}

const TURN_MS = 700;
const face = 'col-start-1 row-start-1 flex min-w-0 flex-col overflow-hidden rounded-[24px]';

function FlipCard({ m }: { m: Model }) {
  const [flipped, setFlipped] = useState(false);
  // 3D is on only while the card is turning or turned: browsers draw the text of a resting 3D card slightly blurred.
  const [turning, setTurning] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const is3d = flipped || turning;
  const detailsButton = useRef<HTMLButtonElement>(null);
  const backButton = useRef<HTMLButtonElement>(null);

  const flip = (next: boolean) => {
    setFlipped(next);
    setTurning(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setTurning(false), TURN_MS + 50);
    // Keyboard focus follows to the side that is now showing (it cannot be focused before React has updated it).
    setTimeout(() => (next ? backButton : detailsButton).current?.focus({ preventScroll: true }), 50);
  };

  return (
    // Lifts under a mouse. Touch screens have no hover, so nothing depends on it.
    <article
      onKeyDown={(e) => {
        if (e.key === 'Escape' && flipped) flip(false);
      }}
      className={cn('group h-full transition-transform duration-500 ease-out motion-safe:[@media(hover:hover)]:hover:-translate-y-2', is3d && '[perspective:1600px]')}
    >
      {/* Both sides share one grid cell, so the card is always as tall as the taller side and does not jump when it turns. */}
      <div
        style={{ transitionDuration: `${TURN_MS}ms` }}
        className={cn(
          'grid h-full rounded-[24px] transition-transform ease-[cubic-bezier(0.4,0.1,0.2,1)] motion-reduce:transition-none',
          is3d ? '[transform-style:preserve-3d] [&>*]:[backface-visibility:hidden]' : '[&>*:last-child]:invisible',
          flipped && '[transform:rotateY(180deg)]',
        )}
      >
        <Front m={m} hidden={flipped} buttonRef={detailsButton} onFlip={() => flip(true)} />
        <Back m={m} hidden={!flipped} buttonRef={backButton} onFlip={() => flip(false)} />
      </div>
    </article>
  );
}

type SideProps = { m: Model; hidden: boolean; buttonRef: React.RefObject<HTMLButtonElement | null>; onFlip: () => void };

function Front({ m, hidden, buttonRef, onFlip }: SideProps) {
  return (
    <div
      inert={hidden}
      className={cn(
        face,
        'border border-ink/10 bg-white shadow-[0_24px_48px_-36px_rgba(74,32,20,0.45)] transition-shadow duration-500 [@media(hover:hover)]:group-hover:shadow-[0_36px_60px_-30px_rgba(74,32,20,0.5)]',
      )}
    >
      <Relationship m={m} />

      <div className="flex flex-1 flex-col px-5 pb-5 pt-5 sm:px-6 sm:pb-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-[26px] font-bold leading-tight tracking-[-0.02em]">{m.label}</h3>
          {m.id === 'referral' && <span className="shrink-0 whitespace-nowrap rounded-full bg-[#FBE4D5] px-3 py-1 text-[14px] font-semibold text-signal-700">Easiest start</span>}
        </div>
        <p className="mt-1 text-[17px] text-ink/70">{m.tagline}</p>

        <div className="mt-4 border-t border-ink/10 pt-4">
          <p className="text-[15px] text-ink/70">You earn</p>
          <p className="font-display text-[24px] font-bold leading-tight tracking-[-0.02em] text-signal-600 lg:text-[20px] xl:text-[25px]">{m.earnHeadline}</p>
          {/* Two lines are reserved where the text can wrap, so the rows below line up across the three cards */}
          <p className="mt-1 text-[16px] leading-6 text-ink/70 lg:min-h-12 xl:min-h-0">{m.earnText}</p>
        </div>

        <p className="mt-4 text-pretty text-[16px] leading-6 text-ink/70">
          <span className="font-semibold text-ink">Best when</span> {m.bestFor.charAt(0).toLowerCase() + m.bestFor.slice(1)}
        </p>

        <div className="mt-auto grid grid-cols-[minmax(0,1fr)_auto] gap-2.5 pt-5 xl:grid-cols-2">
          <ApplyAsButton detail={{ model: m.id }} className="inline-flex h-12 items-center justify-center rounded-full bg-signal-600 text-[16px] font-semibold text-white transition-colors hover:bg-signal-700">
            Apply<span className="sr-only">{m.cta.replace('Apply', '')}</span>
          </ApplyAsButton>
          <button
            ref={buttonRef}
            type="button"
            onClick={onFlip}
            className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-ink/20 px-4 text-[16px] font-semibold transition-colors hover:border-ink hover:bg-ink hover:text-paper"
          >
            View details<span className="sr-only"> of {m.label}</span>
            <RotateCw className="h-4 w-4 transition-transform duration-500 motion-safe:[@media(hover:hover)]:group-hover:rotate-90" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}

function Back({ m, hidden, buttonRef, onFlip }: SideProps) {
  const rows = [
    ['You do', m.youDo],
    ['We do', m.weDo],
    ['Client talks to', m.clientTalksTo],
    ['Client pays', m.clientPays],
    ['You get paid', m.youGetPaid],
  ];
  return (
    <div
      inert={hidden}
      className={cn(
        face,
        'bg-[#1A0E0A] bg-[radial-gradient(120%_60%_at_100%_100%,#B23A1B_0%,rgba(140,44,20,0.7)_38%,transparent_85%)] px-5 pb-5 pt-4 text-paper [transform:rotateY(180deg)] sm:px-6 sm:pb-6',
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-[22px] font-bold leading-tight tracking-[-0.02em]">{m.label}</h3>
        <button ref={buttonRef} type="button" onClick={onFlip} className="-mr-2 inline-flex h-11 items-center gap-2 rounded-full px-3 text-[16px] font-medium text-paper/85 transition-colors hover:bg-white/10 hover:text-white">
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back
        </button>
      </div>

      <dl className="mt-2 flex flex-1 flex-col">
        {rows.map(([k, v]) => (
          <div key={k} className="grid flex-1 grid-cols-[108px_minmax(0,1fr)] items-center gap-x-3 border-t border-white/15 py-2.5 lg:grid-cols-[92px_minmax(0,1fr)] xl:grid-cols-[108px_minmax(0,1fr)]">
            <dt className="text-[15px] text-paper/75">{k}</dt>
            <dd className="text-pretty text-[16px] font-semibold leading-snug">{v}</dd>
          </div>
        ))}
      </dl>

      <ApplyAsButton detail={{ model: m.id }} className="mt-3 inline-flex h-12 items-center justify-center rounded-full bg-paper-50 text-[16px] font-semibold text-ink transition-colors hover:bg-signal-600 hover:text-white">
        {m.cta}
      </ApplyAsButton>
    </div>
  );
}

type Person = 'you' | 'client' | 'us';
const people: Record<Person, { label: string; icon: LucideIcon }> = {
  you: { label: 'You', icon: UserRound },
  client: { label: 'Client', icon: Building2 },
  us: { label: 'Agentiq BD', icon: Code2 },
};

/** Who works with whom. A dashed line is a lighter link: an introduction, or a team the client does not see. */
const relationships: Record<Model['id'], { order: Person[]; dashed?: number; caption: string }> = {
  referral: { order: ['you', 'client', 'us'], dashed: 0, caption: 'You introduce. The client works with us.' },
  'co-delivery': { order: ['you', 'client', 'us'], caption: 'Both teams work with the client.' },
  'white-label': { order: ['client', 'you', 'us'], dashed: 1, caption: 'We stay behind your brand.' },
};

/** Picture at the top of each card. Under a mouse, the lines between the people fill in. */
function Relationship({ m }: { m: Model }) {
  const { order, dashed, caption } = relationships[m.id];
  return (
    <figure className="bg-[#FBE4D5] px-5 py-5 sm:px-6">
      <div className="flex items-start">
        {order.map((p, i) => {
          const { label, icon: Icon } = people[p];
          return (
            <Fragment key={p}>
              {i > 0 && (
                <span aria-hidden className={cn('relative mt-[25px] h-0.5 min-w-3 flex-1', dashed === i - 1 ? 'bg-[repeating-linear-gradient(90deg,rgba(10,10,11,0.35)_0_5px,transparent_5px_10px)]' : 'bg-ink/20')}>
                  <span
                    style={{ transitionDelay: `${(i - 1) * 250}ms` }}
                    className={cn(
                      'absolute inset-0 origin-left scale-x-0 transition-transform duration-500 ease-out [@media(hover:hover)]:group-hover:scale-x-100',
                      dashed === i - 1 ? 'bg-[repeating-linear-gradient(90deg,#CC3B2A_0_5px,#FBE4D5_5px_10px)]' : 'bg-signal-600',
                    )}
                  />
                </span>
              )}
              <span className="flex w-[74px] shrink-0 flex-col items-center gap-1.5">
                <span className={cn('flex h-[52px] w-[52px] items-center justify-center rounded-full', p === 'you' ? 'bg-signal-600 text-white' : p === 'client' ? 'bg-ink text-paper' : 'border-2 border-ink/25 bg-white')}>
                  <Icon className="h-[22px] w-[22px]" strokeWidth={1.9} aria-hidden />
                </span>
                <span className="whitespace-nowrap text-[14px] font-semibold">{label}</span>
              </span>
            </Fragment>
          );
        })}
      </div>
      <figcaption className="sr-only">{caption}</figcaption>
    </figure>
  );
}
