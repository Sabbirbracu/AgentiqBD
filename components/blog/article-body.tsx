import Link from 'next/link';
import { BlogArt } from '@/components/blog/blog-art';
import { BarsBlock, CompareBlock, FlowBlock, MatrixBlock, PhotoBlock, StatsBlock, TimelineBlock } from '@/components/blog/blog-visuals';
import { isLiveHref, slugify, type Block } from '@/lib/blog';
import { cn } from '@/lib/utils';

/** Renders **bold**, `code` and [text](href) inside a string. Internal links use next/link; external ones open in a new tab. */
export function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) return <strong key={i} className="font-semibold text-ink">{part.slice(2, -2)}</strong>;
        if (part.startsWith('`') && part.endsWith('`'))
          return (
            <code key={i} className="rounded-md border border-ink/10 bg-paper-200/70 px-1.5 py-0.5 font-mono text-[0.86em] text-ink">
              {part.slice(1, -1)}
            </code>
          );
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const [, label, href] = link;
          if (!isLiveHref(href)) return <span key={i}>{label}</span>;
          const cls = 'text-signal-600 underline decoration-signal/40 decoration-1 underline-offset-[4px] transition-colors hover:text-signal-700 hover:decoration-signal-700';
          return href.startsWith('/') ? (
            <Link key={i} href={href} className={cls}>
              {label}
            </Link>
          ) : (
            <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={cls}>
              {label}
            </a>
          );
        }
        return part;
      })}
    </>
  );
}

/** Notes and tips share a quiet panel; only a warning gets the accent, so it still stands out when it matters. */
const calloutBox = { note: 'bg-paper-200/80', tip: 'bg-paper-200/80', warning: 'bg-signal/[0.08]' } as const;

/** Body text size and colour, shared by paragraphs and lists. */
const prose = 'text-[18px] leading-[1.7] text-ink/85 sm:text-[19px]';
const h2 = 'scroll-mt-28 text-balance text-[25px] font-bold leading-[1.25] tracking-[-0.02em] text-ink sm:text-[29px]';

function BlockView({ b }: { b: Block }) {
  switch (b.type) {
    case 'p':
      return (
        <p className={cn('mt-6 text-pretty', prose)}>
          <Inline text={b.text} />
        </p>
      );
    case 'h2':
      return (
        <h2 id={slugify(b.text)} className={cn('mt-14 sm:mt-16', h2)}>
          {b.text}
        </h2>
      );
    case 'h3':
      return (
        <h3 id={slugify(b.text)} className="mt-10 scroll-mt-28 text-[20px] font-bold leading-snug tracking-[-0.01em] text-ink sm:text-[22px]">
          {b.text}
        </h3>
      );
    case 'list': {
      const L = b.ordered ? 'ol' : 'ul';
      return (
        <L className={cn('mt-6 space-y-3 pl-6 marker:text-signal-600', b.ordered ? 'list-decimal marker:font-semibold' : 'list-disc', prose)}>
          {b.items.map((item, i) => (
            <li key={i} className="pl-1.5">
              <Inline text={item} />
            </li>
          ))}
        </L>
      );
    }
    case 'steps':
      return (
        <ol className="mt-8 space-y-7">
          {b.items.map((s, i) => (
            <li key={i} className="grid grid-cols-[28px_minmax(0,1fr)] gap-x-3 sm:grid-cols-[36px_minmax(0,1fr)]">
              <span aria-hidden className="text-[18px] font-bold leading-[1.5] tabular-nums text-signal-600 sm:text-[19px]">
                {i + 1}
              </span>
              <div>
                <p className="text-[18px] font-bold leading-[1.5] text-ink sm:text-[19px]">{s.title}</p>
                <p className={cn('mt-1', prose)}>
                  <Inline text={s.text} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      );
    case 'quote':
      return (
        <figure className="my-9 border-l-[3px] border-signal pl-5 sm:pl-7">
          <blockquote className="text-pretty text-[20px] font-medium leading-[1.5] text-ink sm:text-[22px]">“{b.text}”</blockquote>
          {b.cite && <figcaption className="mt-3 text-[15px] text-ink/60">{b.cite}</figcaption>}
        </figure>
      );
    case 'callout':
      return (
        <aside className={cn('my-10 rounded-xl px-6 py-5 sm:px-8 sm:py-6', calloutBox[b.tone])}>
          <p className={cn('text-[18px] font-bold', b.tone === 'warning' ? 'text-signal-700' : 'text-ink')}>{b.title}</p>
          <p className="mt-1.5 text-[17px] leading-[1.65] text-ink/85">
            <Inline text={b.text} />
          </p>
        </aside>
      );
    case 'code':
      return (
        <figure className="my-10 overflow-hidden rounded-xl bg-paper-200/80">
          <figcaption className="flex items-center justify-between gap-3 px-5 pt-4 sm:px-6">
            <span className="text-[15px] font-semibold text-ink">{b.caption ?? 'Example'}</span>
            <span className="text-[14px] text-ink/60">{b.lang}</span>
          </figcaption>
          <pre className="overflow-x-auto p-5 font-mono text-[14.5px] leading-[1.7] text-ink/90 sm:px-6">
            <code>{b.code}</code>
          </pre>
        </figure>
      );
    case 'table':
      // On phones each row becomes a small labelled group, so nobody has to scroll sideways to read a sentence. The
      // explicit roles keep it a table for screen readers, because `display: block` would otherwise drop that.
      return (
        <figure className="my-10">
          <table role="table" className="w-full border-collapse text-left text-[16.5px] leading-[1.5] max-sm:block">
            <thead role="rowgroup" className="max-sm:sr-only">
              <tr role="row" className="border-b-2 border-ink">
                {b.head.map((h, i) => (
                  <th role="columnheader" key={i} className="py-3 pr-5 align-bottom font-bold text-ink last:pr-0">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody role="rowgroup" className="max-sm:block max-sm:border-t-2 max-sm:border-ink">
              {b.rows.map((r, i) => (
                <tr role="row" key={i} className="border-b border-ink/[0.12] max-sm:block max-sm:py-4">
                  {r.map((c, j) => (
                    <td role="cell" key={j} className={cn('align-top max-sm:block sm:py-3.5 sm:pr-5 sm:last:pr-0', j === 0 ? 'font-semibold text-ink max-sm:text-[17.5px]' : 'text-ink/80 max-sm:mt-2')}>
                      {j > 0 && b.head[j] && <span className="block text-[14.5px] text-ink/60 sm:hidden">{b.head[j]}</span>}
                      <Inline text={c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {b.caption && <figcaption className="mt-3 text-[15px] leading-relaxed text-ink/60">{b.caption}</figcaption>}
        </figure>
      );
    case 'figure':
      return (
        <figure className="my-12">
          <BlogArt art={b.art} className="aspect-[16/10] rounded-xl" />
          <figcaption className="mt-3 text-[15px] leading-relaxed text-ink/60">{b.caption}</figcaption>
        </figure>
      );
    case 'photo':
      return <PhotoBlock b={b} />;
    case 'bars':
      return <BarsBlock b={b} />;
    case 'stats':
      return <StatsBlock b={b} />;
    case 'flow':
      return <FlowBlock b={b} />;
    case 'timeline':
      return <TimelineBlock b={b} />;
    case 'matrix':
      return <MatrixBlock b={b} />;
    case 'compare':
      return <CompareBlock b={b} />;
  }
}

export function ArticleBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="[&>*:first-child]:mt-0">
      {blocks.map((b, i) => (
        <BlockView key={i} b={b} />
      ))}
    </div>
  );
}

/** Always open (not an accordion): search engines and AI assistants weigh visible answers, and readers skim them. */
export function ArticleFaq({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  return (
    <section aria-labelledby={slugify(title)} className="mt-14 sm:mt-16">
      <h2 id={slugify(title)} className={h2}>
        {title}
      </h2>
      <div className="mt-4 divide-y divide-ink/[0.12]">
        {items.map((f) => (
          <div key={f.q} className="py-6 last:pb-0">
            <h3 className="text-[19px] font-bold leading-snug text-ink">{f.q}</h3>
            <p className="mt-2 text-pretty text-[18px] leading-[1.65] text-ink/85">
              <Inline text={f.a} />
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
