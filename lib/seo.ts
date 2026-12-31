import { coreServices, faqs, founder, products, projects, site } from '@/lib/content';
import { packagePages } from '@/lib/package-pages';
import { productPageById } from '@/lib/product-pages';
import { servicePages } from '@/lib/service-pages';
import { getPosts } from '@/lib/blog';
import { jobs, type JobPost } from '@/lib/careers';
import { offers, offersLive } from '@/lib/offers';

/**
 * Search and AI-assistant visibility helpers: canonical URLs, the sitemap route list and JSON-LD builders.
 * Everything here is derived from content.ts so the structured data can never drift from what the page says.
 */

export const absoluteUrl = (path = '/') => new URL(path, site.url).toString();

/**
 * Date the sitemap reports as "last modified". Search engines ignore lastmod when it is always "today", so
 * bump this only when page content really changes.
 */
export const contentUpdated = '2026-12-31';

/**
 * Every public, indexable route. /brand/* is internal and is excluded here and in robots.ts. A function, so scheduled
 * blog posts join on their publish day; blog posts carry their own date as lastModified.
 */
export const sitemapRoutes = (): { path: string; priority: number; lastModified?: string }[] => [
  { path: '/', priority: 1 },
  { path: '/services', priority: 0.9 },
  ...servicePages.map((s) => ({ path: `/services/${s.id}`, priority: 0.8 })),
  { path: '/packages', priority: 0.9 },
  ...packagePages.map((p) => ({ path: `/packages/${p.id}`, priority: 0.8 })),
  ...(offersLive() ? ['/offers', ...offers.map((o) => `/offers/${o.slug}`)].map((path) => ({ path, priority: 0.8 })) : []),
  { path: '/products', priority: 0.8 },
  ...products.map((p) => ({ path: `/products/${p.id}`, priority: 0.8 })),
  ...projects.map((p) => ({ path: `/work/${p.id}`, priority: 0.7 })),
  { path: '/blog', priority: 0.7 },
  ...getPosts().map((p) => ({ path: `/blog/${p.slug}`, priority: 0.6, lastModified: p.updated ?? p.date })),
  { path: '/agenticore', priority: 0.6 },
  { path: '/ai-employees', priority: 0.6 },
  { path: '/workflows', priority: 0.5 },
  { path: '/partners', priority: 0.7 },
  { path: '/careers', priority: 0.6 },
  ...jobs.filter((j) => j.open).map((j) => ({ path: `/careers/${j.id}`, priority: 0.6, lastModified: j.datePosted })),
  { path: '/privacy', priority: 0.2 },
  { path: '/terms', priority: 0.2 },
];

/** Only real profile URLs: the '#' placeholders in content.ts must never reach structured data. */
const realProfiles = [
  ...site.social.map((s) => s.href),
  ...founder.social.map((s) => s.href),
].filter((h) => h.startsWith('http'));

export const orgId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;
export const founderId = `${site.url}/#founder`;

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': orgId,
        name: site.name,
        alternateName: ['Agentiq', 'AgentiqBD', 'Agentiq BD Ltd'],
        url: site.url,
        logo: { '@type': 'ImageObject', url: absoluteUrl('/brand/agentiqbd-mark.png') },
        image: absoluteUrl('/opengraph-image'),
        description: site.description,
        slogan: site.tagline,
        email: site.email,
        telephone: `+88${site.phone}`,
        address: {
          '@type': 'PostalAddress',
          streetAddress: site.address,
          addressLocality: 'Dhaka',
          addressCountry: 'BD',
        },
        areaServed: [{ '@type': 'Country', name: 'Bangladesh' }, 'Worldwide'],
        knowsAbout: [
          'AI agents',
          'Agentic AI',
          'AI agent development',
          'AI chatbots',
          'AI voice agents',
          'Business workflow automation',
          'Retrieval-augmented generation',
          'ERP and industrial AI',
          'Custom software and SaaS development',
          'Software development in Bangladesh',
        ],
        founder: { '@id': founderId },
        ...(realProfiles.length ? { sameAs: realProfiles } : {}),
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'sales',
          email: site.email,
          telephone: `+88${site.phone}`,
          availableLanguage: ['English', 'Bengali'],
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Agentiq BD services',
          itemListElement: coreServices.map((s) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: s.title,
              description: s.description,
              url: absoluteUrl(`/services/${s.id}`),
              provider: { '@id': orgId },
            },
          })),
        },
      },
      {
        '@type': 'Person',
        '@id': founderId,
        name: founder.name,
        jobTitle: founder.title,
        image: absoluteUrl(founder.photo),
        worksFor: { '@id': orgId },
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'BRAC University' },
        ...(founder.social.some((s) => s.href.startsWith('http'))
          ? { sameAs: founder.social.map((s) => s.href).filter((h) => h.startsWith('http')) }
          : {}),
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: site.url,
        name: site.name,
        description: site.description,
        publisher: { '@id': orgId },
        inLanguage: 'en',
      },
      ...products.map((p) => ({
        '@type': 'SoftwareApplication',
        name: p.name,
        description: p.summary,
        applicationCategory: productPageById(p.id)?.applicationCategory ?? 'BusinessApplication',
        operatingSystem: productPageById(p.id)?.operatingSystem ?? 'Web',
        creator: { '@id': orgId },
        url: absoluteUrl(`/products/${p.id}`),
        ...(p.href ? { sameAs: p.href } : {}),
        ...(p.status === 'Live' ? { offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } } : {}),
      })),
    ],
  };
}

export function faqJsonLd(items: { q: string; a: string }[] = faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.name,
      item: absoluteUrl(t.path),
    })),
  };
}

/** WebPage node with a freshness date; `about` ties the page to the organisation entity for AI assistants. */
export function webPageJsonLd(p: { name: string; description: string; path: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${absoluteUrl(p.path)}#webpage`,
    url: absoluteUrl(p.path),
    name: p.name,
    description: p.description,
    inLanguage: 'en',
    dateModified: contentUpdated,
    isPartOf: { '@id': websiteId },
    about: { '@id': orgId },
    publisher: { '@id': orgId },
  };
}

/** Google for Jobs listing. Only call for open roles; a filled role must drop this so it leaves job search. */
export function jobPostingJsonLd(job: JobPost) {
  const html = [
    ...job.intro.map((p) => `<p>${p}</p>`),
    ...job.responsibilities.map((r) => `<p><strong>${r.title}</strong></p><ul>${r.items.map((i) => `<li>${i}</li>`).join('')}</ul>`),
    `<p><strong>You must have</strong></p><ul>${job.mustHave.map((i) => `<li>${i}</li>`).join('')}</ul>`,
    `<p><strong>Nice to have</strong></p><ul>${job.niceToHave.map((i) => `<li>${i}</li>`).join('')}</ul>`,
    `<p><strong>Salary:</strong> ${job.salary.label}. ${job.salary.note}</p>`,
  ].join('');
  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: `${job.title} (${job.team})`,
    description: html,
    datePosted: job.datePosted,
    ...(job.validThrough ? { validThrough: `${job.validThrough}T23:59:59+06:00` } : {}),
    employmentType: job.employmentType,
    totalJobOpenings: job.vacancies,
    hiringOrganization: { '@type': 'Organization', '@id': orgId, name: site.name, sameAs: site.url, logo: absoluteUrl('/brand/agentiqbd-mark.png') },
    jobLocation: {
      '@type': 'Place',
      address: { '@type': 'PostalAddress', streetAddress: site.address, addressLocality: 'Dhaka', addressRegion: 'Dhaka', addressCountry: 'BD' },
    },
    baseSalary: {
      '@type': 'MonetaryAmount',
      currency: job.salary.currency,
      value: { '@type': 'QuantitativeValue', minValue: job.salary.min, maxValue: job.salary.max, unitText: 'MONTH' },
    },
    experienceRequirements: { '@type': 'OccupationalExperienceRequirements', monthsOfExperience: job.experienceMonths },
    directApply: false,
    url: absoluteUrl(`/careers/${job.id}`),
  };
}

/** Glossary of a page as a DefinedTermSet, so search engines and AI assistants can quote each definition. */
export function definedTermsJsonLd(p: { name: string; path: string; terms: { term: string; definition: string }[] }) {
  const id = `${absoluteUrl(p.path)}#terms`;
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    '@id': id,
    name: p.name,
    url: absoluteUrl(p.path),
    hasDefinedTerm: p.terms.map((t) => ({ '@type': 'DefinedTerm', name: t.term, description: t.definition, inDefinedTermSet: id })),
  };
}

export function serviceJsonLd(s: {
  name: string;
  description: string;
  path: string;
  price?: { min: number; max?: number };
  /** The search phrase this offer answers, e.g. "ecommerce website development in Bangladesh". Defaults to `name`. */
  serviceType?: string;
  keywords?: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.name,
    description: s.description,
    url: absoluteUrl(s.path),
    serviceType: s.serviceType ?? s.name,
    ...(s.keywords?.length && { keywords: s.keywords.join(', ') }),
    provider: { '@id': orgId },
    areaServed: [{ '@type': 'Country', name: 'Bangladesh' }, 'Worldwide'],
    // Packages publish a USD range; an open range ("$3,000+") has no maxPrice.
    ...(s.price && {
      offers: {
        '@type': 'Offer',
        url: absoluteUrl(s.path),
        priceCurrency: 'USD',
        ...(s.price.min === 0 && s.price.max === 0
          ? { price: 0 }
          : { priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'USD', minPrice: s.price.min, ...(s.price.max && { maxPrice: s.price.max }) } }),
      },
    }),
  };
}

/** One article as a BlogPosting, authored by the founder entity and published by the organisation. */
export function blogPostingJsonLd(p: {
  title: string;
  description: string;
  path: string;
  date: string;
  updated?: string;
  section: string;
  keywords: string[];
  words: number;
  /** Cover photo path; illustrated posts use the site image. */
  image?: string;
}) {
  const url = absoluteUrl(p.path);
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: p.title,
    description: p.description,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    datePublished: p.date,
    dateModified: p.updated ?? p.date,
    articleSection: p.section,
    keywords: p.keywords.join(', '),
    wordCount: p.words,
    inLanguage: 'en',
    image: absoluteUrl(p.image ?? '/opengraph-image'),
    author: { '@type': 'Person', '@id': founderId, name: founder.name, url: absoluteUrl('/#why') },
    publisher: { '@id': orgId },
    isPartOf: { '@type': 'Blog', '@id': `${absoluteUrl('/blog')}#blog` },
  };
}
