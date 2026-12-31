import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { offersLive } from '@/lib/offers';
import { ButtonLink } from '@/components/ui/button';
import { Reveal } from '@/components/ui/reveal';
import { HeroScene } from './hero-scene';

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-paper-50 text-ink">
      {/* One viewport: copy on top, the illustrated river scene anchored to the bottom edge. */}
      <div className="relative flex min-h-svh flex-col">
        <div className="container-x relative z-10 pt-[clamp(6.5rem,15.5svh,10rem)] text-center">
          {offersLive() && (
            <Reveal className="mb-[clamp(0.9rem,2.4svh,1.6rem)]">
              <Link
                href="/offers"
                className="group inline-flex items-center gap-2.5 rounded-full border border-ink/10 bg-white/80 py-1.5 pl-1.5 pr-4 text-[14px] font-medium text-ink/80 shadow-[0_10px_30px_-18px_rgba(10,10,11,0.5)] transition-colors hover:border-signal/50 hover:text-ink"
              >
                <span className="rounded-full bg-signal px-2.5 py-1 font-mono text-[11px] font-bold text-paper">2027</span>
                <span>
                  Free AI audit<span className="hidden sm:inline"> and offers for your industry</span>
                </span>
                <ArrowRight className="h-4 w-4 text-signal transition-transform group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </Reveal>
          )}
          <Reveal delay={0.06}>
            <h1 className="mx-auto max-w-5xl text-balance font-display text-[clamp(2.4rem,min(5.6vw,9.9svh),5rem)] font-bold leading-[1.04] tracking-[-0.022em]">
              Turn complexity
              <br />
              into <span className="accent-serif text-scarlet">intelligence.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mx-auto mt-[clamp(1.1rem,2.65svh,1.9rem)] max-w-[54rem] text-pretty text-[clamp(1rem,1.3vw,1.25rem)] leading-[1.5] text-[#2B2F3A]">
              We engineer intelligent software, automate business workflows,
              <br className="hidden md:block" /> and integrate AI into everyday operations.
            </p>
          </Reveal>

          <Reveal delay={0.22}>
            <div className="mt-[clamp(1rem,2.53svh,2rem)] flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink
                href="/#contact"
                className="h-[50px] gap-3 bg-flame px-[34px] text-base font-semibold hover:bg-flame-600 shadow-[0_12px_30px_-10px_rgba(252,82,44,0.75)]"
              >
                Start a Project
              </ButtonLink>
              <ButtonLink href="/#work" variant="ghost" arrow={false} className="h-[50px] px-6 text-base">
                Explore Our Work
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        {/* reserves the artwork's height under the copy, so the two never collide */}
        <div aria-hidden className="shrink-0" style={{ height: 'calc(max(100vw, 1040px) * 0.2302)' }} />

        <HeroScene />
      </div>
    </section>
  );
}
