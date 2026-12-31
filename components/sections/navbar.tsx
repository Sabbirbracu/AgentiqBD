'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  ChevronDown,
  FlaskConical,
  FolderKanban,
  Handshake,
  Menu,
  Newspaper,
  Package,
  Rocket,
  ScanSearch,
  ShoppingBag,
  Workflow,
  X,
  type LucideIcon,
} from 'lucide-react';
import { Logo } from '@/components/brand/logo';
import { serviceIcons } from '@/components/brand/service-icons';
import { coreServices, moreMenu, packages } from '@/lib/content';
import { offersLive } from '@/lib/offers';
import { cn } from '@/lib/utils';

type MenuId = 'services' | 'packages' | 'more';

const packageIcons: Record<string, LucideIcon> = {
  audit: ScanSearch,
  commerce: ShoppingBag,
  'saas-mvp': Rocket,
  automation: Workflow,
  'business-software': Building2,
};

const moreIcons: Record<string, LucideIcon> = {
  'case-studies': FolderKanban,
  partner: Handshake,
  blog: Newspaper,
  rnd: FlaskConical,
  careers: BriefcaseBusiness,
  products: Package,
};

const moreHref = (href?: string) => href;

type PreviewItem = {
  id: string;
  title: string;
  short: string;
  description: string;
  tags: readonly string[];
  Icon: LucideIcon;
  /** 16:9 thumbnail in public/menu. Built by `Brand Graphics/Menu Thumbnails/build.py`; the words live in that file. */
  thumb: string;
  /** Where the row links. Without it the row is "coming soon": hoverable for the preview, not clickable. */
  href?: string;
  /** Packages only: who it is for, and a CTA overriding the menu's. Prices stay off the menu (owner's call). */
  audience?: string;
  cta?: string;
  /** The free audit: a "Free" badge and a highlighted "start here" row. */
  featured?: boolean;
};

/** Menu order for services (the home bento keeps coreServices' own order): custom software leads, then the AI services. */
const menuOrder = ['custom-software', 'ai-agents', 'chatbots', 'voice', 'workflow-automation', 'knowledge-rag', 'integrations', 'business-systems', 'reporting'];
const rank = (id: string) => {
  const i = menuOrder.indexOf(id);
  return i === -1 ? menuOrder.length : i;
};
const menuServices = [...coreServices].sort((a, b) => rank(a.id) - rank(b.id));

const serviceItems: PreviewItem[] = menuServices.map((s) => ({
  id: s.id,
  title: s.title,
  short: s.tagline,
  description: s.description,
  tags: s.tags,
  Icon: serviceIcons[s.id],
  thumb: `/menu/services-${s.id}.jpg`,
  href: `/services/${s.id}`,
}));

const packageItems: PreviewItem[] = packages.map((p) => ({
  id: p.id,
  title: p.title,
  short: p.short,
  description: p.description,
  tags: p.tags,
  Icon: packageIcons[p.id],
  thumb: `/menu/packages-${p.id}.jpg`,
  href: `/packages/${p.id}`,
  featured: p.free,
  audience: p.audience,
  cta: p.free ? 'See the free audit' : 'View package',
}));

const moreItems: PreviewItem[] = moreMenu.map((m) => ({
  id: m.id,
  title: m.label,
  short: m.text,
  description: m.description,
  tags: m.tags,
  Icon: moreIcons[m.id],
  thumb: `/menu/more-${m.id}.jpg`,
  href: moreHref(m.href),
}));

/** Brand gradient behind the mega menus: near-black with warm orange light from the corners. Fully opaque, so text stays readable. */
const panelBg =
  'bg-ink [background-image:radial-gradient(60%_85%_at_100%_100%,rgba(232,79,61,0.34),transparent_70%),radial-gradient(45%_60%_at_0%_0%,rgba(232,79,61,0.12),transparent_70%)]';

const thumbSizes = '620px';

function ThumbFrame({ href, onNavigate, children }: { href?: string; onNavigate: () => void; children: React.ReactNode }) {
  const cls = 'group/thumb relative mt-5 block aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-[#141416]';
  return href ? (
    <a href={href} onClick={onNavigate} tabIndex={-1} aria-hidden className={cls}>
      {children}
    </a>
  ) : (
    <div aria-hidden className={cls}>
      {children}
    </div>
  );
}

/** Two-pane mega menu: the list on the left, a live preview with a graphic on the right. */
function PreviewMenu({
  label,
  previewLabel,
  items,
  cta,
  attached,
  onNavigate,
}: {
  label: string;
  previewLabel: string;
  items: PreviewItem[];
  cta: string;
  /** True when the header is a floating card: the panel hangs directly below it with no gap. */
  attached: boolean;
  onNavigate: () => void;
}) {
  const [active, setActive] = useState(0);
  const cur = items[active];
  const rowCls = (i: number) =>
    cn(
      'group relative flex flex-1 items-center gap-3.5 rounded-2xl px-3 py-2 transition-colors',
      items[i].featured
        ? cn(
            'border border-signal/50 bg-gradient-to-r from-signal/25 via-signal/10 to-transparent shadow-[0_0_40px_-12px_rgba(232,79,61,0.8)]',
            i === active ? 'from-signal/35 border-signal/80' : 'hover:border-signal/80',
          )
        : i === active
          ? 'bg-white/[0.09]'
          : 'hover:bg-white/[0.05]',
    );

  return (
    <div
      className={cn(
        'grid grid-cols-[1fr_1.05fr] border border-white/10 p-2 text-paper shadow-[0_40px_90px_-30px_rgba(0,0,0,0.7)]',
        panelBg,
        attached ? 'rounded-b-[28px] rounded-t-none border-t-0' : 'rounded-[28px]',
        // Package descriptions differ in length; a fixed floor keeps the panel from growing and shrinking between rows.
        items.some((i) => i.audience) && 'min-h-[590px]',
      )}
    >
      <div className="flex flex-col p-3">
        <p className="eyebrow px-3 pb-2 text-paper/50">{label}</p>
        <ul className="flex flex-1 flex-col">
          {items.map((it, i) => {
            const body = (
              <>
                <span
                  className={cn(
                    'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors',
                    i === active || it.featured ? 'bg-signal text-paper' : 'bg-white/10 text-signal-300',
                  )}
                >
                  <it.Icon className="h-[18px] w-[18px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className={cn('block truncate font-display text-[15.5px] font-semibold leading-tight', it.href ? 'text-paper' : 'text-paper/60')}>
                    {it.title}
                  </span>
                  <span className="mt-0.5 block truncate text-[13px] text-paper/70">
                    {it.featured && <span className="font-semibold text-signal-300">Start here · </span>}
                    {it.short}
                  </span>
                </span>
                {it.featured && (
                  <span className="shrink-0 rounded-full bg-signal px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-paper shadow-[0_6px_18px_-6px_rgba(232,79,61,0.9)]">
                    Free
                  </span>
                )}
                {it.href ? (
                  <ArrowUpRight className={cn('h-4 w-4 shrink-0 transition-all', i === active ? 'text-signal-300 opacity-100' : 'opacity-0')} />
                ) : (
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-paper/65">Soon</span>
                )}
              </>
            );
            return (
              <li key={it.id} className={cn('flex max-h-[84px] flex-1 flex-col', it.featured && 'mb-2.5')}>
                {it.href ? (
                  <a href={it.href} onClick={onNavigate} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} className={rowCls(i)}>
                    {body}
                  </a>
                ) : (
                  <div aria-disabled="true" tabIndex={0} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} className={rowCls(i)}>
                    {body}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex flex-col rounded-[22px] border border-white/10 bg-ink/50 p-6 backdrop-blur-sm">
        <p className="eyebrow text-paper/50">{previewLabel}</p>
        {/* Loads the menu's other thumbnails once it opens, so moving down the list swaps pictures without a blank frame. */}
        <div aria-hidden className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0">
          {items.map((it) => (
            <Image key={it.id} src={it.thumb} alt="" width={1280} height={720} sizes={thumbSizes} loading="eager" />
          ))}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={cur.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="mt-3 flex flex-1 flex-col"
          >
            <h3 className="display text-[1.55rem] font-bold leading-tight text-paper">{cur.title}</h3>
            {cur.featured && (
              <p className="mt-2.5 w-fit rounded-full bg-signal px-3.5 py-1 font-mono text-[11.5px] font-bold uppercase tracking-wider text-paper">
                100% free · 48-hour delivery
              </p>
            )}
            <p className="mt-2 text-pretty text-[14px] leading-relaxed text-paper/75">{cur.description}</p>
            {cur.audience && (
              <p className="mt-2 text-pretty text-[13px] leading-relaxed text-paper/60">
                <span className="font-semibold text-paper/85">For: </span>
                {cur.audience}
              </p>
            )}

            {/* The title and link beside it say the same thing, so the picture is decorative and skipped by keyboards. */}
            <ThumbFrame href={cur.href} onNavigate={onNavigate}>
              <Image
                src={cur.thumb}
                alt=""
                fill
                sizes={thumbSizes}
                loading="eager"
                className="object-cover transition-transform duration-500 group-hover/thumb:scale-[1.03]"
              />
            </ThumbFrame>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <ul className="flex flex-wrap gap-1.5">
                {cur.tags.map((t) => (
                  <li key={t} className="rounded-md border border-white/20 bg-white/[0.06] px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-wider text-paper/75">
                    {t}
                  </li>
                ))}
              </ul>
              {cur.href ? (
                <a
                  href={cur.href}
                  onClick={onNavigate}
                  className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-signal-300 transition-colors hover:text-paper"
                >
                  {cur.cta ?? (cta === 'auto' ? `Open ${cur.title}` : cta)}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              ) : (
                <span className="font-mono text-[11px] uppercase tracking-wider text-paper/55">Coming soon</span>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/** Pixels of scroll in one direction before the header hides or comes back, so small trackpad jitter is ignored. */
const SCROLL_INTENT = 8;

/**
 * Transparent at the top of every page and a floating dark pill once scrolled, as on the home page.
 * The pill slides away while the reader scrolls down and returns as soon as they scroll up.
 * `overDark` is for pages whose top is dark: the transparent header then uses light text and logo.
 */
export function Navbar({ overDark = false }: { overDark?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  // Read inside the scroll listener without re-subscribing it.
  const pinned = useRef(false);
  // Light text and logo: on the dark pill, or over a dark page top.
  const light = scrolled || overDark;
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<MenuId | null>(null);
  // Checked in the browser, so the link also goes away after the last day on pages built before it.
  const [showOffer, setShowOffer] = useState(true);
  useEffect(() => setShowOffer(offersLive()), []);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 });

  useEffect(() => {
    lastY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const delta = y - lastY.current;
      if (y < 120 || pinned.current) {
        // Near the top, or while a menu is open, the header always stays.
        setHidden(false);
        lastY.current = y;
      } else if (Math.abs(delta) >= SCROLL_INTENT) {
        setHidden(delta > 0);
        lastY.current = y;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    pinned.current = open || menu !== null;
    if (pinned.current) setHidden(false);
  }, [open, menu]);

  useEffect(() => {
    if (!menu) return;
    const onDown = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setMenu(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(null);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [menu]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Hover opens a menu; leaving its trigger or panel closes it after a short grace period, so the cursor can travel
  // from the trigger down to the panel without the menu flickering shut.
  const openMenu = (id: MenuId) => {
    clearTimeout(closeTimer.current);
    setMenu(id);
  };
  const holdMenu = () => clearTimeout(closeTimer.current);
  const releaseMenu = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMenu(null), 200);
  };
  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const linkCls = cn(
    'whitespace-nowrap rounded-full px-[10px] py-2 text-[14.8px] transition-colors xl:px-[17px]',
    light ? 'text-paper/65 hover:bg-white/[0.06] hover:text-paper' : 'text-[#2C313B] hover:bg-ink/[0.05] hover:text-ink',
  );

  const trigger = (id: MenuId, label: string) => (
    <button
      key={id}
      type="button"
      aria-expanded={menu === id}
      aria-haspopup="true"
      onMouseEnter={() => openMenu(id)}
      onMouseLeave={releaseMenu}
      onFocus={() => openMenu(id)}
      onClick={() => openMenu(id)}
      className={cn(
        'inline-flex items-center gap-1 whitespace-nowrap rounded-full px-[10px] py-2 text-[14.8px] transition-colors xl:px-[17px]',
        menu === id && (light ? 'bg-white/[0.06] text-paper' : 'bg-ink/[0.05] text-ink'),
        light ? 'text-paper/65 hover:bg-white/[0.06] hover:text-paper' : 'text-[#2C313B] hover:bg-ink/[0.05] hover:text-ink',
      )}
    >
      {label}
      <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', menu === id && 'rotate-180')} />
    </button>
  );

  const close = () => {
    clearTimeout(closeTimer.current);
    setMenu(null);
  };

  return (
    <header
      ref={headerRef}
      // Tabbing into a hidden header brings it back into view.
      onFocus={() => setHidden(false)}
      onBlur={(e) => {
        // Keyboard users: close the menu once focus moves outside the header.
        if (!headerRef.current?.contains(e.relatedTarget as Node | null)) setMenu(null);
      }}
      className={cn(
        'fixed inset-x-0 top-0 z-50 px-3 transition-[padding,transform] duration-500 ease-out sm:px-6',
        scrolled ? 'pt-3 sm:pt-4' : 'pt-0',
        hidden && '-translate-y-[calc(100%+1rem)]',
      )}
    >
      <div
        className={cn(
          'relative mx-auto flex max-w-[1280px] items-center justify-between overflow-hidden border px-3 pl-4 transition-all duration-500 sm:pl-5 sm:pr-5',
          'rounded-full',
          scrolled
            ? 'h-14 border-white/10 bg-ink/90 backdrop-blur-xl sm:h-16'
            : 'h-16 border-transparent bg-transparent lg:h-20',
          // Only while visible: the shadow is taller than the slide-away distance and would leave a grey smudge on the page.
          scrolled && !hidden && 'shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]',
        )}
      >
        <Link href="/#top" aria-label="Agentiq BD home" className="flex" onClick={() => setOpen(false)}>
          <Logo tone={light ? 'paper' : 'ink'} size="lg" />
        </Link>

        <nav className="hidden items-center lg:flex" aria-label="Primary">
          {trigger('services', 'Services')}
          {trigger('packages', 'Packages')}
          {showOffer && (
            <a
              href="/offers"
              onMouseEnter={close}
              className={cn(linkCls, 'font-semibold', light ? 'text-signal-300' : 'text-signal-700')}
            >
              2027 Offer
            </a>
          )}
          <a href="/products" onMouseEnter={close} className={linkCls}>
            Products
          </a>
          <a href="/#why" onMouseEnter={close} className={linkCls}>
            About
          </a>
          {trigger('more', 'More')}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="/#contact"
            className={cn(
              'group hidden h-11 whitespace-nowrap items-center gap-2.5 rounded-full px-[25px] text-[15px] font-medium transition-colors hover:bg-flame hover:text-paper sm:inline-flex',
              light ? 'bg-paper text-ink' : 'bg-ink text-paper',
            )}
          >
            Start a Project
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <button
            type="button"
            className={cn(
              'inline-flex h-10 w-10 items-center justify-center rounded-full border lg:hidden',
              light ? 'border-white/15 text-paper' : 'border-ink/20 text-ink',
            )}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <motion.div
          style={{ scaleX: progress }}
          className="absolute inset-x-6 bottom-0 h-px origin-left bg-signal"
          aria-hidden
        />
      </div>

      {/* desktop mega menus */}
      <AnimatePresence>
        {menu && (
          <motion.div
            key={menu}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="mx-auto hidden max-w-[1280px] lg:block"
          >
            {/* The gap above the panel is padding, not margin, so it counts as part of the menu's hover area. */}
            <div className={cn('mx-auto max-w-[1000px]', !scrolled && 'pt-2')} onMouseEnter={holdMenu} onMouseLeave={releaseMenu}>
              {menu === 'services' && (
                <PreviewMenu label="Our services" previewLabel="Service preview" items={serviceItems} cta="Discuss this service" attached={scrolled} onNavigate={close} />
              )}
              {menu === 'packages' && (
                <PreviewMenu label="Our packages" previewLabel="Package preview" items={packageItems} cta="Ask about this package" attached={scrolled} onNavigate={close} />
              )}
              {menu === 'more' && (
                <PreviewMenu label="More from Agentiq BD" previewLabel="Preview" items={moreItems} cta="auto" attached={scrolled} onNavigate={close} />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-2 max-h-[calc(100svh-6rem)] max-w-[1240px] overflow-y-auto rounded-3xl border border-white/10 bg-ink/95 p-3 backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col" aria-label="Mobile">
              {showOffer && (
                <a
                  href="/offers"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-2xl border border-signal/50 bg-signal/15 px-4 py-3.5 font-display text-xl text-paper transition-colors hover:bg-signal/25"
                >
                  2027 Offer
                  <ArrowUpRight className="h-5 w-5 text-signal-300" />
                </a>
              )}
              <p className="eyebrow px-4 pb-1 pt-3 text-paper/35">Services</p>
              {menuServices.map((s) => (
                <a
                  key={s.id}
                  href={`/services/${s.id}`}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-4 py-2.5 font-display text-[17px] text-paper/85 transition-colors hover:bg-white/5"
                >
                  {s.title}
                </a>
              ))}
              <p className="eyebrow px-4 pb-1 pt-4 text-paper/35">Packages</p>
              {packages.map((p) => (
                <a
                  key={p.id}
                  href={`/packages/${p.id}`}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-4 py-2.5 font-display text-[17px] text-paper/85 transition-colors hover:bg-white/5"
                >
                  {p.title}
                  {p.free && <span className="ml-2 rounded-full bg-signal px-2 py-0.5 align-middle font-mono text-[11px] font-bold uppercase text-paper">Free</span>}
                </a>
              ))}
              <p className="eyebrow px-4 pb-1 pt-4 text-paper/35">More</p>
              {moreMenu.map((m) => {
                const href = moreHref(m.href);
                return href ? (
                  <a
                    key={m.id}
                    href={href}
                    onClick={() => setOpen(false)}
                    className="rounded-2xl px-4 py-2.5 font-display text-[17px] text-paper/85 transition-colors hover:bg-white/5"
                  >
                    {m.label}
                  </a>
                ) : (
                  <span key={m.id} className="flex items-center justify-between rounded-2xl px-4 py-2.5 font-display text-[17px] text-paper/40">
                    {m.label}
                    <span className="font-mono text-[10px] uppercase tracking-wider">Soon</span>
                  </span>
                );
              })}
              <div className="my-2 h-px bg-white/10" />
              <a
                href="/products"
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3.5 font-display text-xl text-paper/85 transition-colors hover:bg-white/5"
              >
                Products
              </a>
              <a
                href="/#why"
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3.5 font-display text-xl text-paper/85 transition-colors hover:bg-white/5"
              >
                About
              </a>
              <a
                href="/#contact"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex h-12 items-center justify-center rounded-full bg-signal font-medium text-paper"
              >
                Start a Project
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
