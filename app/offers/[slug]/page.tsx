import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { OfferLandingPage } from '@/components/sections/offer-landing';
import { JsonLd } from '@/components/seo/json-ld';
import { offerBySlug, offers, offersLive } from '@/lib/offers';
import { packagePageById } from '@/lib/package-pages';
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd, serviceJsonLd, webPageJsonLd } from '@/lib/seo';

/** Hourly, so the page starts redirecting to /packages once the offers end. */
export const revalidate = 3600;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return offers.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const offer = offerBySlug((await params).slug);
  if (!offer) return {};
  const path = `/offers/${offer.slug}`;
  return {
    title: offer.metaTitle,
    description: offer.metaDescription,
    keywords: offer.keywords,
    alternates: { canonical: path },
    openGraph: { title: `${offer.metaTitle} · Agentiq BD`, description: offer.metaDescription, url: absoluteUrl(path), type: 'website' },
  };
}

export default async function OfferPage({ params }: Props) {
  const offer = offerBySlug((await params).slug);
  if (!offer) notFound();
  if (!offersLive()) redirect('/packages');
  const path = `/offers/${offer.slug}`;
  const pkg = packagePageById(offer.packageId);

  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({ name: offer.metaTitle, description: offer.metaDescription, path }),
          serviceJsonLd({
            name: offer.name,
            description: offer.metaDescription,
            path,
            price: pkg && { min: pkg.minPrice, max: pkg.maxPrice },
            serviceType: offer.keywords[0],
            keywords: offer.keywords,
          }),
          faqJsonLd(offer.faqs),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: '2027 offers', path: '/offers' },
            { name: offer.name, path },
          ]),
        ]}
      />
      <OfferLandingPage offer={offer} />
    </>
  );
}
