'use client';

import { useEffect, useMemo, useState } from 'react';
import { Check, ChevronDown, Link2 } from 'lucide-react';
import { SocialIcon } from '@/components/ui/social-icon';
import type { Heading } from '@/lib/blog';
import { cn } from '@/lib/utils';

/** Tracks which heading is at the top of the viewport, for the table of contents highlight. */
function useActiveHeading(items: Heading[]) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const onScroll = () => {
      let cur = items[0]?.id;
      for (const { id } of items) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 140) cur = id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [items]);
  return active;
}

function TocList({ items, active, onPick, className }: { items: Heading[]; active?: string; onPick?: () => void; className?: string }) {
  return (
    <ul className={className}>
      {items.map((h) => (
        <li key={h.id}>
          <a
            href={`#${h.id}`}
            onClick={onPick}
            aria-current={active === h.id ? 'location' : undefined}
            className={cn('block py-[7px] leading-snug transition-colors', active === h.id ? 'font-semibold text-ink' : 'text-ink/60 hover:text-ink')}
          >
            {h.text}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Sections only: sub-headings would double the list without helping anyone find their place. */
const sections = (items: Heading[]) => items.filter((h) => h.level === 2);

/** Left column on wide screens: sticky contents that follow the reader. */
export function ArticleToc({ items }: { items: Heading[] }) {
  const list = useMemo(() => sections(items), [items]);
  const active = useActiveHeading(list);
  return (
    <nav aria-labelledby="toc" className="sticky top-28 max-h-[calc(100vh-9rem)] overflow-y-auto pb-4 text-[15px] scrollbar-none">
      <p id="toc" className="mb-2 font-bold">Contents</p>
      <TocList items={list} active={active} />
    </nav>
  );
}

/** Below xl the contents collapse into a disclosure above the article. */
export function MobileToc({ items }: { items: Heading[] }) {
  const [open, setOpen] = useState(false);
  const list = sections(items);
  return (
    <div className="mb-8 border-y border-ink/10 xl:hidden">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex min-h-[52px] w-full items-center justify-between text-left text-[16px] font-semibold">
        Contents
        <ChevronDown aria-hidden className={cn('h-5 w-5 text-ink/60 transition-transform', open && 'rotate-180')} />
      </button>
      {open && (
        <nav aria-label="Contents" className="pb-4 text-[16px]">
          <TocList items={list} onPick={() => setOpen(false)} />
        </nav>
      )}
    </div>
  );
}

/** Share row at the end of the article, where a reader decides whether it was worth passing on. */
export function ShareLinks({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: nothing to do */
    }
  };
  const share = [
    { kind: 'linkedin' as const, label: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
    { kind: 'x' as const, label: 'X', href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}` },
    { kind: 'facebook' as const, label: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}` },
  ];
  const button = 'flex h-11 items-center justify-center rounded-full border border-ink/15 text-ink/75 transition-colors hover:border-ink hover:text-ink';
  return (
    <div className="flex gap-2">
      {share.map((s) => (
        <a key={s.kind} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${s.label}`} className={cn(button, 'w-11')}>
          <SocialIcon kind={s.kind} className="h-4 w-4" />
        </a>
      ))}
      <button type="button" onClick={copy} className={cn(button, 'gap-2 px-4 text-[15px] font-medium')}>
        {copied ? <Check aria-hidden className="h-4 w-4" /> : <Link2 aria-hidden className="h-4 w-4" />}
        <span aria-live="polite">{copied ? 'Copied' : 'Copy link'}</span>
      </button>
    </div>
  );
}
