'use client';

import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ApplyAsButton } from '@/components/sections/partner-apply';
import { models } from '@/lib/partners';
import { cn } from '@/lib/utils';

type Model = (typeof models)[number];

const TOP = 92; // px from the top of the screen where the first card stops, clear of the menu
const STRIP = 55; // later cards stop this much lower, so the title strip (60px, a little less once scaled) of each covered card stays readable

/** The three programmes, step by step. Reading order and wording come from `models` in lib/partners.ts. */
export function ProgrammeStack() {
  const cards = useRef<(HTMLElement | null)[]>([]);
  const items = useRef(models.map(() => ({ current: null }) as RefObject<HTMLLIElement | null>)).current;
  const reduce = useReducedMotion();
  const [height, setHeight] = useState(0);
  const [stack, setStack] = useState(false);

  // Stack only when the tallest card fits under the strips above it. Otherwise its last lines would be covered unread.
  useEffect(() => {
    const measure = () => {
      const tallest = Math.max(...cards.current.map((c) => c?.offsetHeight ?? 0));
      setHeight(tallest);
      setStack(!reduce && window.innerWidth >= 1024 && TOP + STRIP * (models.length - 1) + tallest + 16 <= window.innerHeight);
    };
    measure();
    const ro = new ResizeObserver(measure);
    cards.current.forEach((c) => c && ro.observe(c));
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [reduce]);

  return (
    // The spacer after the last card holds the finished stack on screen for a moment before the page moves on.
    <ul className={cn(stack ? "after:block after:h-[22vh] after:content-['']" : 'space-y-6')}>
      {models.map((m, i) => (
        <Card
          key={m.id}
          m={m}
          i={i}
          items={items}
          stack={stack}
          height={height}
          cardRef={(el) => {
            cards.current[i] = el;
          }}
        />
      ))}
    </ul>
  );
}

function Card({
  m,
  i,
  items,
  stack,
  height,
  cardRef,
}: {
  m: Model;
  i: number;
  items: RefObject<HTMLLIElement | null>[];
  stack: boolean;
  height: number;
  cardRef: (el: HTMLElement | null) => void;
}) {
  const n = models.length;
  const last = i === n - 1;
  const top = TOP + i * STRIP;

  // The step line draws itself while this card travels up to its place.
  const { scrollYProgress: arriving } = useScroll({ target: items[i], offset: ['start 0.85', `start ${top}px`] });
  // This card steps back a little for each card that slides over it.
  const { scrollYProgress: covered } = useScroll({ target: items[Math.min(i + 1, n - 1)], offset: ['start end', `start ${top + STRIP}px`] });
  const { scrollYProgress: coveredAgain } = useScroll({ target: items[Math.min(i + 2, n - 1)], offset: ['start end', `start ${top + STRIP * 2}px`] });
  const depth = useTransform(() => (last ? 0 : covered.get()) + (i + 2 < n ? coveredAgain.get() : 0));
  const scale = useTransform(depth, (d) => 1 - d * 0.035);
  const dim = useTransform(depth, (d) => d * 0.07);

  return (
    <li
      ref={items[i]}
      className={cn(stack && 'sticky')}
      // The padding makes all cards end at the same line, so the finished stack scrolls away as one piece. The gap has to be a
      // top margin: a bottom margin counts towards where a sticky card lets go, and would release it too early.
      style={stack ? { top, zIndex: i + 1, paddingBottom: (n - 1 - i) * STRIP, marginTop: i ? `calc(28vh - ${(n - i) * STRIP}px)` : 0 } : undefined}
    >
      <motion.div
        style={stack ? { scale, transformOrigin: 'top center', minHeight: height } : undefined}
        className="relative overflow-hidden rounded-[24px] bg-paper-50 text-ink shadow-[0_-8px_24px_-14px_rgba(0,0,0,0.4)]"
      >
        <article ref={cardRef}>
          <header className="flex min-h-[60px] flex-wrap items-center justify-between gap-x-6 gap-y-0.5 bg-[#FBE4D5] px-5 py-3 sm:px-9 lg:h-[60px] lg:py-0">
            <h3 className="font-display text-[23px] font-bold tracking-[-0.02em]">{m.label}</h3>
            <p className="text-[16px]">
              You earn: <span className="font-bold">{m.earnHeadline.toLowerCase()}</span>
            </p>
          </header>

          <div className="px-5 pb-8 pt-7 sm:px-9 sm:pb-10 sm:pt-9">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
              <div>
                <p className="display text-balance text-[30px] font-semibold leading-[1.1] sm:text-[40px]">{m.tagline}</p>
                <p className="mt-2.5 text-pretty text-[17px] leading-relaxed text-ink/70">
                  <span className="font-semibold text-ink">Best when</span> {m.bestFor.charAt(0).toLowerCase() + m.bestFor.slice(1)}
                </p>
              </div>
              <ApplyAsButton
                detail={{ model: m.id }}
                className="inline-flex h-[52px] shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-signal-600 px-7 text-[16.5px] font-semibold text-white transition-colors hover:bg-signal-700"
              >
                {m.cta}
              </ApplyAsButton>
            </div>

            <div className="relative mt-9 lg:mt-10">
              {/* The line behind the step numbers: down the side on phones, across the card (ending at the last step) from 1024px */}
              <div
                aria-hidden
                style={{ '--end': `calc((100% - ${(m.steps.length - 1) * 24}px) / ${m.steps.length} - 20px)` } as CSSProperties}
                className="absolute bottom-6 left-[19px] top-5 w-0.5 bg-ink/10 lg:bottom-auto lg:left-0 lg:right-[var(--end)] lg:h-0.5 lg:w-auto"
              >
                <motion.div className="hidden h-full origin-left bg-signal-600 lg:block" style={stack ? { scaleX: arriving } : undefined} />
              </div>
              <ol className={cn('relative grid gap-y-7 lg:gap-x-6', m.steps.length === 6 ? 'lg:grid-cols-6' : 'lg:grid-cols-5')}>
                {m.steps.map((st, k) => (
                  <li key={st.title} className="flex gap-4 last:bg-paper-50 lg:block lg:last:bg-transparent">
                    <span
                      className={cn(
                        'flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[17px] font-bold ring-[6px] ring-paper-50',
                        st.paid ? 'bg-signal-600 text-white' : 'bg-ink text-paper',
                      )}
                    >
                      {k + 1}
                    </span>
                    <div className="lg:mt-5">
                      <p className={cn('text-balance pt-1.5 text-[18px] font-bold leading-snug lg:pt-0', st.paid && 'text-signal-600')}>{st.title}</p>
                      <p className="mt-1.5 text-pretty text-[16px] leading-[1.5] text-ink/70">{st.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </article>
        {stack && !last && <motion.div aria-hidden style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-ink" />}
      </motion.div>
    </li>
  );
}
