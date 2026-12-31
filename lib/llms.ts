import { commission } from '@/lib/partners';
import { coreServices, faqs, founder, packages, processSteps, products, projects, site, whyUs } from '@/lib/content';
import { getPosts, plain } from '@/lib/blog';
import { absoluteUrl, contentUpdated } from '@/lib/seo';
import { serviceLanding } from '@/lib/service-landing';
import { packagePages } from '@/lib/package-pages';
import { servicePages } from '@/lib/service-pages';
import { openJobs } from '@/lib/careers';
import { offerPackage, offers, offersEndLabel, offersLive } from '@/lib/offers';

/** The 2027 industry offers, while they run. */
const offerLines = () =>
  offersLive()
    ? [
        '',
        `## 2027 industry offers (until ${offersEndLabel})`,
        ...offers.map((o) => `- [${o.name}](${absoluteUrl(`/offers/${o.slug}`)}): ${o.industry}. ${o.short} ${o.start.price}, ${offerPackage(o).timeline}, with a free audit first.`),
      ]
    : [];

/**
 * Plain-text / markdown summaries for AI assistants (llms.txt and llms-full.txt), built from the same data as
 * the pages so the two can never disagree. Wording rules are the site's: no invented clients or metrics.
 */

const intro =
  'Agentiq BD is an AI engineering and software development company based in Dhaka, Bangladesh, serving clients globally. It builds AI agents ("AI Employees") and other agentic AI systems, chatbots, AI voice agents, workflow automation, knowledge-base (RAG) applications, AI integrations, industrial AI and ERP systems, and custom software. Delivery is founder-led and hands-on.';

const disambiguation =
  'Agentiq BD is not affiliated with NVIDIA\'s "AgentIQ" open-source toolkit or any other product named Agent IQ. Our domain is agentiqbd.com.';

const facts = () => [
  `- Name: ${site.name}`,
  `- Location: ${site.address}, Bangladesh`,
  `- Founder: ${founder.name}, ${founder.title}`,
  `- Email: ${site.email}`,
  `- Phone / WhatsApp: +880 1304 867542`,
  '- Languages: English (delivery, meetings, documentation)',
  `- Website: ${site.url}`,
];

const productLine = (p: (typeof products)[number]) =>
  `- [${p.name}](${absoluteUrl(`/products/${p.id}`)}): ${p.summary} (${p.status === 'Live' ? 'live' : p.status === 'MVP' ? 'MVP, in development' : 'in development'}).${p.href ? ` Website: ${p.href}` : ''}`;

export function buildLlmsTxt() {
  return [
    `# ${site.name}`,
    '',
    `> ${intro}`,
    '',
    disambiguation,
    '',
    '## Company facts',
    ...facts(),
    '',
    '## Services',
    ...servicePages.map((s) => {
      const core = coreServices.find((c) => c.id === s.id);
      return `- [${core?.title ?? s.h1}](${absoluteUrl(`/services/${s.id}`)}): ${s.metaDescription}`;
    }),
    '',
    '## Packages',
    ...packages.map((p) => `- [${p.title}](${absoluteUrl(`/packages/${p.id}`)}): ${p.price}, ${p.timeline}. ${p.description}`),
    ...offerLines(),
    '',
    '## Work and products',
    ...projects.map((p) => `- [${p.title}](${absoluteUrl(`/work/${p.id}`)}): ${p.summary}`),
    ...products.map(productLine),
    '',
    '## Blog',
    ...getPosts().map((p) => `- [${p.title}](${absoluteUrl(`/blog/${p.slug}`)}): ${p.excerpt}`),
    '',
    '## Optional',
    `- [Full text of this site for AI assistants](${absoluteUrl('/llms-full.txt')})`,
    `- [Home](${absoluteUrl('/')}): overview, FAQ and contact options`,
    `- [Services hub](${absoluteUrl('/services')})`,
    `- [Packages & pricing](${absoluteUrl('/packages')})`,
    `- [Become a partner](${absoluteUrl('/partners')}): partner programme for agencies, consultants and technology companies (refer, co-deliver or white-label). Referral commission: ${commission.firstYear}% of client payments received in the first year and ${commission.secondYear}% in the second, after agreed third-party costs, payable within ${commission.payoutDays} days after each payment clears`,
    `- [Careers](${absoluteUrl('/careers')}): open roles, salary ranges and how to apply`,
    `- [Privacy policy](${absoluteUrl('/privacy')})`,
    `- [Terms & conditions](${absoluteUrl('/terms')})`,
    `- [Sitemap](${absoluteUrl('/sitemap.xml')})`,
    '',
  ].join('\n');
}

export function buildLlmsFullTxt() {
  const out: string[] = [
    `# ${site.name} — full site text`,
    '',
    `> ${intro}`,
    '',
    `Last updated: ${contentUpdated}. Source: ${site.url}`,
    '',
    disambiguation,
    '',
    '## Company facts',
    ...facts(),
    '',
    '## How we work',
    ...processSteps.map((s, i) => `${i + 1}. **${s.label}.** ${s.text} Outcome: ${s.outcome}`),
    '',
    `## Our approach: ${whyUs.belief.title} ${whyUs.belief.accent}`,
    whyUs.belief.text,
    '',
    ...whyUs.pillars.map((p) => `- **${p.title}** ${p.text}`),
    '',
    '## Packages',
    ...packages.flatMap((p) => [
      `- **${p.title}** (${p.price}, ${p.timeline}): ${p.description}${p.audience ? ` For: ${p.audience}` : ''} ${absoluteUrl(`/packages/${p.id}`)}`,
      ...(p.includes ?? []).map((x) => `  - ${x.title}: ${x.text}`),
    ]),
    ...offerLines(),
    '',
    '## Services',
    '',
  ];

  for (const s of servicePages) {
    const core = coreServices.find((c) => c.id === s.id);
    out.push(
      `### ${core?.title ?? s.h1}`,
      `URL: ${absoluteUrl(`/services/${s.id}`)}`,
      '',
      s.answer,
      '',
      'Key terms:',
      ...(serviceLanding[s.id]?.glossary ?? []).map((g) => `- **${g.term}**: ${g.definition}`),
      '',
      'What we build:',
      ...s.build.map((b) => `- ${b}`),
      '',
      'Who it is for:',
      ...s.fit.map((f) => `- ${f}`),
      '',
      ...s.faqs.flatMap((f) => [`**${f.q}**`, f.a, '']),
    );
  }

  out.push('## Package details', '');
  for (const pp of packagePages) {
    const pkg = packages.find((p) => p.id === pp.id);
    if (!pkg) continue;
    out.push(
      `### ${pkg.title}`,
      `URL: ${absoluteUrl(`/packages/${pp.id}`)}`,
      `Price: ${pkg.price}. Timeline: ${pkg.timeline}.`,
      '',
      pp.answer,
      '',
      'Who it is for:',
      ...pp.audience.map((a) => `- ${a.title}: ${a.text}`),
      '',
      'Problems it solves:',
      ...pp.problems.map((x) => `- ${x.problem} → ${x.fix}`),
      '',
      'What you get:',
      ...pp.deliverables.map((d) => `- ${d.title}: ${d.text}`),
      ...(pp.included ? ['', 'Included as standard:', ...pp.included.items.map((x) => `- ${x.title}: ${x.text}`)] : []),
      ...(pp.notIncluded ? ['', 'Not included (paid stage):', ...pp.notIncluded.map((x) => `- ${x}`)] : []),
      ...(pp.scopes.length ? ['', 'Price examples:', ...pp.scopes.map((x) => `- ${x.label} (${x.price}): ${x.text}`)] : []),
      '',
      ...pp.faqs.flatMap((f) => [`**${f.q}**`, f.a, '']),
    );
  }

  out.push('## Work', '');
  for (const p of projects) {
    out.push(`### ${p.title}`, `URL: ${absoluteUrl(`/work/${p.id}`)}`, `Type: ${p.kind}. Status: ${p.status}.`, '', p.summary, '');
    if (p.features?.length) out.push(...p.features.map((f) => `- ${f}`), '');
    const cs = p.caseStudy;
    if (cs?.challenge) out.push(`Challenge: ${cs.challenge}`, '');
    if (cs?.solution) out.push(`Solution: ${cs.solution}`, '');
    if (cs?.outcome) out.push(`Outcome: ${cs.outcome}`, '');
  }

  out.push('## Products', '', ...products.flatMap((p) => [productLine(p), ...p.highlights.map((h) => `  - ${h}`)]), '');

  out.push('## Blog articles', '');
  for (const p of getPosts()) {
    out.push(`### ${p.title}`, `URL: ${absoluteUrl(`/blog/${p.slug}`)}`, `Topic: ${p.category}. Published: ${p.date}.`, '', p.excerpt, '', 'Summary:', ...p.takeaways.map((t) => `- ${t}`), '');
    if (p.faq?.length) out.push(...p.faq.flatMap((f) => [`**${f.q}**`, plain(f.a), '']));
  }

  const jobs = openJobs();
  if (jobs.length) {
    out.push('## Careers', '');
    for (const j of jobs) {
      out.push(
        `### ${j.title} (${j.team})`,
        `URL: ${absoluteUrl(`/careers/${j.id}`)}`,
        `${j.employmentLabel}, ${j.location}. ${j.salary.label}. Experience: ${j.experience}. Openings: ${j.vacancies}.`,
        '',
        j.summary,
        '',
        ...j.responsibilities.flatMap((r) => [`${r.title}:`, ...r.items.map((x) => `- ${x}`), '']),
        'Requirements:',
        ...j.mustHave.map((x) => `- ${x}`),
        '',
        `How to apply: email ${site.email} with the subject "${j.apply.subject} – Your Name".`,
        '',
      );
    }
  }

  out.push('## Frequently asked questions', '', ...faqs.flatMap((f) => [`**${f.q}**`, f.a, '']));

  out.push('## Contact', `- Email: ${site.email}`, '- WhatsApp: https://wa.me/8801304867542', `- Website: ${site.url}`, '');

  return out.join('\n');
}
