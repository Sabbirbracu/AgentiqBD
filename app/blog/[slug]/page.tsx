import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Navbar } from '@/components/sections/navbar';
import { Footer } from '@/components/sections/footer';
import { ArticleBody, ArticleFaq } from '@/components/blog/article-body';
import { ArticleToc, MobileToc, ShareLinks } from '@/components/blog/article-toc';
import { BlogCover } from '@/components/blog/blog-cover';
import { JsonLd } from '@/components/seo/json-ld';
import { blogAuthor, faqHeading, formatDate, getPosts, headings, plain, postBySlug, readMinutes, relatedPosts, toCard, wordCount } from '@/lib/blog';
import { coreServices, founder, site } from '@/lib/content';
import { offers, offersEndLabel, offersLive } from '@/lib/offers';
import { absoluteUrl, blogPostingJsonLd, breadcrumbJsonLd, faqJsonLd } from '@/lib/seo';

/**
 * Live posts are built ahead of time. A scheduled post 404s until its day; after that the first request renders it
 * (dynamicParams is on by default), and the hourly revalidation picks it up.
 */
export const revalidate = 3600;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) return {};
  const path = `/blog/${p.slug}`;
  const title = p.metaTitle ?? p.title;
  return {
    title,
    description: p.excerpt,
    keywords: p.keywords,
    authors: [{ name: blogAuthor.name, url: absoluteUrl('/#why') }],
    alternates: { canonical: path },
    openGraph: {
      title: `${title} · Agentiq BD`,
      description: p.excerpt,
      url: absoluteUrl(path),
      type: 'article',
      publishedTime: p.date,
      modifiedTime: p.updated ?? p.date,
      authors: [blogAuthor.name],
      section: p.category,
      tags: p.tags,
      // Illustrated posts fall back to the site-wide opengraph-image.
      ...(typeof p.cover !== 'string' && { images: [{ url: absoluteUrl(p.cover.src), width: p.cover.width, height: p.cover.height, alt: p.cover.alt }] }),
    },
    ...(typeof p.cover !== 'string' && { twitter: { card: 'summary_large_image' as const, title: `${title} · Agentiq BD`, description: p.excerpt, images: [absoluteUrl(p.cover.src)] } }),
  };
}

/**
 * Reading layout: one 720px column (about 75 characters a line) that everything shares, from breadcrumb to call to
 * action. Wide screens add the contents on the left; the matching empty track on the right keeps the text centred.
 * Nothing else sits beside the text, so there is only one thing to look at while reading.
 */
const shell = 'mx-auto w-full max-w-[720px] px-5 sm:px-0 xl:max-w-[1280px] xl:px-8';
const columns = 'xl:grid xl:grid-cols-[208px_minmax(0,720px)_208px] xl:justify-between';
const textLink = 'font-semibold text-signal-600 underline decoration-signal/40 underline-offset-4 transition-colors hover:text-signal-700 hover:decoration-signal-700';

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = postBySlug(slug);
  if (!post) notFound();

  const path = `/blog/${post.slug}`;
  const url = absoluteUrl(path);
  const toc = headings(post);
  const minutes = readMinutes(post);
  const related = relatedPosts(post, 3).map(toCard);
  const offer = offersLive() ? offers.find((o) => o.slug === post.offer) : undefined;
  const services = post.services.flatMap((id) => coreServices.filter((c) => c.id === id));

  return (
    <>
      <JsonLd
        data={[
          blogPostingJsonLd({
            title: post.title,
            description: post.excerpt,
            path,
            date: post.date,
            updated: post.updated,
            section: post.category,
            keywords: post.keywords,
            words: wordCount(post),
            image: typeof post.cover === 'string' ? undefined : post.cover.src,
          }),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: post.title, path },
          ]),
          ...(post.faq?.length ? [faqJsonLd(post.faq.map((f) => ({ q: f.q, a: plain(f.a) })))] : []),
        ]}
      />
      <Navbar />
      <main className="bg-white text-ink">
        <article>
          <header className={`${shell} pt-28 sm:pt-32`}>
            <div className={columns}>
              <div className="xl:col-start-2">
                <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[15px] text-ink/60">
                  <Link href="/blog" className="transition-colors hover:text-ink">Blog</Link>
                  <span aria-hidden className="text-ink/30">/</span>
                  <Link href={`/blog?category=${post.category}`} className="transition-colors hover:text-ink">{post.category}</Link>
                </nav>
                <h1 className="mt-5 text-balance text-[32px] font-bold leading-[1.15] tracking-[-0.025em] sm:text-[42px] sm:leading-[1.12]">{post.title}</h1>
                <p className="mt-5 text-pretty text-[18px] leading-[1.6] text-ink/70 sm:text-[20px]">{post.excerpt}</p>
                <div className="mt-7 flex items-center gap-3">
                  <Image src={blogAuthor.photo} alt="" width={44} height={44} className="h-11 w-11 rounded-full object-cover" />
                  <div className="text-[15px] leading-snug">
                    <p className="font-semibold">{blogAuthor.name}</p>
                    <p className="text-ink/60">
                      {post.updated && 'Updated '}
                      <time dateTime={post.updated ?? post.date}>{formatDate(post.updated ?? post.date)}</time>, {minutes} min read
                    </p>
                  </div>
                </div>
                <BlogCover cover={post.cover} sizes="(min-width: 768px) 720px, 100vw" priority className="mt-9 aspect-video rounded-xl" />
              </div>
            </div>
          </header>

          <div className={`${shell} pt-10 sm:pt-12`}>
            <div className={columns}>
              <aside className="hidden xl:block">
                <ArticleToc items={toc} />
              </aside>

              <div className="min-w-0">
                <MobileToc items={toc} />

                {/* The one tinted panel at the top: a reader in a hurry can stop here */}
                <section aria-labelledby="in-short" className="mb-10 rounded-xl bg-paper-200/80 px-6 py-6 sm:px-8 sm:py-7">
                  <h2 id="in-short" className="text-[18px] font-bold">In short</h2>
                  <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[17px] leading-[1.6] text-ink/85 marker:text-signal">
                    {post.takeaways.map((t) => (
                      <li key={t} className="pl-1">{t}</li>
                    ))}
                  </ul>
                </section>

                <ArticleBody blocks={post.body} />

                {post.faq?.length ? <ArticleFaq title={faqHeading} items={post.faq} /> : null}

                <section aria-labelledby="talk" className="mt-16 rounded-xl bg-ink px-6 py-8 text-paper sm:px-9 sm:py-9">
                  <h2 id="talk" className="text-balance text-[24px] font-bold leading-tight tracking-[-0.015em] sm:text-[27px]">
                    {offer ? `${offer.name}, ${offer.start.price}` : 'Talk to the engineer who would build it'}
                  </h2>
                  <p className="mt-3 max-w-[56ch] text-[17px] leading-[1.6] text-paper/75">
                    {offer
                      ? `${offer.short} Starts with a free audit, open until ${offersEndLabel}.`
                      : 'Describe the bottleneck on a free discovery call. We will tell you honestly whether AI, automation or plain software fits.'}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {offer ? (
                      <Link href={`/offers/${offer.slug}`} className="inline-flex h-12 items-center rounded-full bg-signal px-6 text-[16px] font-semibold text-paper transition-colors hover:bg-signal-600">
                        See the 2027 offer
                      </Link>
                    ) : (
                      <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center rounded-full bg-paper px-6 text-[16px] font-semibold text-ink transition-colors hover:bg-white">
                        Book a call
                      </a>
                    )}
                    <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center rounded-full border border-paper/35 px-6 text-[16px] font-semibold transition-colors hover:bg-white/10">
                      WhatsApp us
                    </a>
                  </div>
                  {services.length > 0 && (
                    <p className="mt-6 text-[15.5px] leading-relaxed text-paper/65">
                      Related services:{' '}
                      {services.map((v, i) => (
                        <span key={v.id}>
                          {i > 0 && ', '}
                          <Link href={`/services/${v.id}`} className="text-paper underline decoration-paper/40 underline-offset-4 hover:decoration-paper">{v.title}</Link>
                        </span>
                      ))}
                    </p>
                  )}
                </section>

                <footer className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex gap-4">
                    <Image src={founder.photo} alt="" width={56} height={56} className="h-14 w-14 shrink-0 rounded-full object-cover" />
                    <div className="text-[16px] leading-[1.55]">
                      <p className="font-bold">{founder.name}</p>
                      <p className="text-ink/65">{founder.title}, Agentiq BD</p>
                      <Link href="/#why" className={`mt-1 inline-block text-[15.5px] ${textLink}`}>About us</Link>
                    </div>
                  </div>
                  <ShareLinks url={url} title={post.title} />
                </footer>
              </div>
            </div>
          </div>
        </article>

        <section aria-labelledby="keep-reading" className="mt-20 border-t border-ink/10 py-16 sm:mt-24">
          <div className="container-x">
            <div className="flex items-baseline justify-between gap-4">
              <h2 id="keep-reading" className="text-[26px] font-bold tracking-[-0.02em]">Keep reading</h2>
              <Link href="/blog" className={`text-[16px] ${textLink}`}>All articles</Link>
            </div>
            <ul className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/blog/${r.slug}`} className="group block">
                    <BlogCover cover={r.cover} sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="aspect-video rounded-xl" />
                    <h3 className="mt-4 text-pretty text-[19px] font-bold leading-snug tracking-[-0.01em] decoration-signal/60 decoration-2 underline-offset-4 group-hover:underline">{r.title}</h3>
                    <p className="mt-2 text-[15px] text-ink/60">{r.minutes} min read</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
