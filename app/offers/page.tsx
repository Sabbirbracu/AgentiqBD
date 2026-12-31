import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { OffersHub } from '@/components/sections/offer-landing';
import { JsonLd } from '@/components/seo/json-ld';
import { offers, offersEndLabel, offersLive } from '@/lib/offers';
import { absoluteUrl, breadcrumbJsonLd, webPageJsonLd } from '@/lib/seo';

/** Hourly, so the page starts redirecting to /packages once the offers end. */
export const revalidate = 3600;

const title = '2027 Offers & Free AI Audit';
const description = `A free AI business audit and ready-made offers for clinics, online stores, home services, real estate, education and manufacturers. Until ${offersEndLabel}.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/offers' },
  openGraph: { title: `${title} · Agentiq BD`, description, url: absoluteUrl('/offers'), type: 'website' },
};

export default function OffersPage() {
  if (!offersLive()) redirect('/packages');
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({ name: title, description, path: '/offers' }),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: '2027 offers', path: '/offers' },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            itemListElement: offers.map((o, i) => ({ '@type': 'ListItem', position: i + 1, name: o.name, url: absoluteUrl(`/offers/${o.slug}`) })),
          },
        ]}
      />
      <OffersHub />
    </>
  );
}
