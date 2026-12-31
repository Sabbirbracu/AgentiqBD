# Agentiq BD — SEO / GEO / AEO playbook

Last updated: 2026-10-27. What is built in code is listed first; what only the owner can do is listed after.

## Built into the site
| What | Where |
|---|---|
| XML sitemap (19 URLs) | `app/sitemap.ts` → `/sitemap.xml` |
| robots.txt (blocks `/brand/`, welcomes AI crawlers) | `app/robots.ts` |
| `llms.txt` for AI assistants | `public/llms.txt` |
| Canonical URLs, robots, OG/Twitter, keyword-led titles | `app/layout.tsx` + each page |
| JSON-LD: Organization/ProfessionalService, Person (founder), WebSite, SoftwareApplication, FAQPage, Service, BreadcrumbList, CreativeWork | `lib/seo.ts`, `components/seo/json-ld.tsx` |
| 9 service landing pages + `/services` hub | `app/services`, copy in `lib/service-pages.ts` |
| Internal links from home tiles, navbar and footer to service pages | `core-services.tsx`, `navbar.tsx`, `footer.tsx` |

When you add or rename a page, add it to `sitemapRoutes` in `lib/seo.ts` and bump `contentUpdated`.

## Submit to Google Search Console
1. Open https://search.google.com/search-console and sign in with the Google account that will own the site.
2. **Add property → Domain** and enter `agentiqbd.com`. Google shows a TXT record.
3. Add that TXT record in your domain registrar's DNS (Vercel DNS if the domain uses Vercel nameservers), then click **Verify**. (Alternative: URL-prefix property `https://www.agentiqbd.com/` with the HTML-tag method; put the code in the `NEXT_PUBLIC_GSC_VERIFICATION` env var in Vercel and redeploy.)
4. **Sitemaps** (left menu) → enter `sitemap.xml` → Submit. Status should read "Success" with 19 discovered pages.
5. **URL Inspection** → paste `https://www.agentiqbd.com/` → **Request indexing**. Repeat for `/services` and the 9 service pages.
6. Also submit the sitemap in Bing Webmaster Tools (https://www.bing.com/webmasters, "Import from Google Search Console" is one click). Bing feeds several AI assistants.

## Keyword map
Volumes below are from Semrush, shared by the owner on 2026-10-29 (database not stated, so treat them as global/US, not Bangladesh). Blank = not pulled yet. To see Bangladesh demand, switch the Semrush database to **Bangladesh (bd)** and re-run the same phrases.

| Target phrase | Page | Volume | KD% | Where it is used |
|---|---|---|---|---|
| agentic ai | `/services/ai-agents` | 90,500 | 96 | title, definition paragraph, FAQ, key terms |
| what is agentic ai / agentic ai definition | `/services/ai-agents` | 33,100 / 18,100 | 87 | FAQ "What is agentic AI?", key term |
| ai agents / ai agent | `/services/ai-agents` | 27,100 / 22,200 | 98 / 100 | H1, title |
| what is an ai agent / what are ai agents | `/services/ai-agents` | 14,800 / 6,600 | 90 / 86 | H2 "What is an AI agent?", key term |
| AI agent development company | `/services/ai-agents` | | | title, keywords |
| AI voice agent / AI receptionist | `/services/voice` | | | title, H1, H2, key terms |
| AI chatbot development / WhatsApp chatbot for business | `/services/chatbots` | | | |
| business process automation Bangladesh | `/services/workflow-automation` | | | |
| knowledge base software (US) | `/services/knowledge-rag` | 1.5M* | 50 | answer paragraph, keywords, key term |
| ai powered knowledge base software (US) | `/services/knowledge-rag` | 1,900 | 57 | title "AI Knowledge Base Software", H1, H2 |
| internal knowledge base software (US) | `/services/knowledge-rag` | 1,000 | 36 | meta description, keywords |
| what is knowledge base software (US) | `/services/knowledge-rag` | 50 | 39 | FAQ "What is knowledge base software?" |
| RAG development / knowledge base chatbot | `/services/knowledge-rag` | | | |
| AI integration services | `/services/integrations` | | | |
| ERP development Bangladesh / AI-enabled ERP | `/services/business-systems` | | | |
| software company in Bangladesh / software development company in Bangladesh | `/` and `/services/custom-software` | | | home title, custom-software title + H1, FAQ "How do I choose a software company in Bangladesh?" |
| AI company in Dhaka / AI company in Bangladesh | `/` | | | home keywords, Who we are copy |

### Package pages (added 2026-10-29)
Chosen from search intent and what Google shows for these queries (Bangladeshi vendor pages, price guides, "best ERP in Bangladesh" lists), not from a keyword tool. **Volumes are blank on purpose:** pull them in Semrush with the **Bangladesh (bd)** database, then fill this table. Each page puts its primary phrase in the `<title>`, the first words of the intro, the Service JSON-LD `serviceType` and the first FAQ; secondary phrases go in the meta description, keywords, FAQs and llms-full.txt. Copy lives in `lib/package-pages.ts`.

| Target phrase | Page | Volume (bd) | KD% | Where it is used |
|---|---|---|---|---|
| ecommerce website development in Bangladesh | `/packages/commerce` | | | title, intro, meta, serviceType |
| ecommerce website price in Bangladesh / ecommerce website cost | `/packages/commerce` | | | FAQ "How much does an e-commerce website cost in Bangladesh?" |
| ecommerce website with AI / AI ecommerce | `/packages/commerce` | | | H1 ("AI built in"), answer, keywords |
| bKash / Nagad payment gateway integration, courier API (Pathao, Steadfast, RedX) | `/packages/commerce` | | | intro, deliverables, FAQ |
| SaaS development company / MVP development company | `/packages/saas-mvp` | | | title, serviceType |
| SaaS MVP development cost / how much does it cost to build a SaaS MVP | `/packages/saas-mvp` | | | first FAQ, price examples |
| how long does MVP development take / what is an MVP | `/packages/saas-mvp` | | | FAQs |
| AI workflow automation / workflow automation services | `/packages/automation` | | | title, intro, serviceType, FAQ "What is AI workflow automation?" |
| AI automation agency (Bangladesh) | `/packages/automation` | | | meta keywords, llms-full (commercial term competitors use) |
| AI knowledge base for employees | `/packages/automation` | | | intro, FAQ |
| ERP software in Bangladesh / ERP software price in Bangladesh | `/packages/business-software` | | | title, serviceType, FAQ "How much does ERP software cost in Bangladesh?" |
| inventory management software Bangladesh / manufacturing ERP | `/packages/business-software` | | | title, intro, FAQ |
| custom ERP vs ready-made ERP | `/packages/business-software` | | | FAQ (answers the "best ERP" comparison intent without claiming "best") |
| free AI audit / AI readiness assessment / AI business audit | `/packages/audit` | | | title, intro, first two FAQs |

### Blog cluster: AI agent testing (added 2026-11-04)
Chosen from Search Console (2026-11-04 export): the testing post had the site's most impressions, mostly US, at position ~11.6, for "how to test ai agents" and a Croatian variant. A new domain cannot win the head terms, so this cluster is the worldwide entry point. Each post links to the testing post and `/services/ai-agents`. Volumes blank: pull them with the **US/global** database.

| Target phrase | Page | Volume | KD% | Where it is used |
|---|---|---|---|---|
| how to test AI agents / AI agent testing | `/blog/testing-ai-agents-before-go-live` | | | metaTitle, title, keywords |
| AI agent evaluation metrics / how to evaluate AI agents / AI agent KPIs | `/blog/ai-agent-evaluation-metrics` | | | metaTitle, title, H2s, bold definition sentences |
| AI agent test cases / AI agent testing checklist / chatbot test cases | `/blog/ai-agent-test-cases` | | | metaTitle, title, template, 12 category H2s |
| RAG evaluation / how to evaluate RAG / RAG testing | `/blog/rag-evaluation` | | | metaTitle, title, definition sentence; linked from `rag-explained` |
| how to test voice AI agents / voice AI agent testing / AI receptionist testing | `/blog/testing-voice-ai-agents` | | | metaTitle, title, entity-accuracy definition; supports `/services/voice` |
| AI agent monitoring / AI agent observability / LLM monitoring | `/blog/monitoring-ai-agents-in-production` | | | metaTitle, title, definition sentence |

### Blog cluster: foreign buyers (added 2026-11-06, scheduled daily)
Search Console (2026-11-06): US = 52 impressions / 0 clicks, Bangladesh = 56 / 11. These posts target buyer-intent and trending questions from US/UK/EU companies. Every post has a short-answer first paragraph, question-style H2s and a `faq` block (rendered on the page + FAQPage JSON-LD + llms-full) for AEO/GEO.

| Live date | Target phrase | Page |
|---|---|---|
| 2026-11-06 | AI agent development cost / cost to build an AI agent | `/blog/ai-agent-development-cost` |
| 2026-11-07 | outsource AI development / software development Bangladesh | `/blog/outsourcing-ai-development-to-bangladesh` |
| 2026-11-08 | what is MCP / Model Context Protocol / MCP server | `/blog/what-is-mcp-model-context-protocol` |
| 2026-11-09 | agentic commerce / AI shopping agents | `/blog/agentic-commerce-ai-shopping-agents` |
| 2026-11-10 | AI agent ROI / is an AI agent worth it | `/blog/ai-agent-roi` |
| 2026-11-11 | how to choose an AI development company | `/blog/how-to-choose-an-ai-development-company` |
| 2026-11-12 | AI receptionist for small business | `/blog/ai-receptionist-small-business` |

### Blog cluster: US clicks (added 2026-11-16, scheduled daily)
US had impressions but ~0 clicks: the site sits on page 2 for broad terms that big sites own. This batch targets long-tail, practical queries where a new domain can reach the top 5 and where the searcher needs to click (templates, code, comparisons, checklists), and deepens the testing cluster that already earns most US impressions. Every post has a short-answer first paragraph, question H2s, a `faq` block and cross-links that turn live on their day.

| Live date | Target phrase | Page |
|---|---|---|
| 2026-11-16 | AI agent testing tools / LLM evaluation tools / promptfoo vs DeepEval / LangSmith vs Langfuse | `/blog/ai-agent-testing-tools` |
| 2026-11-17 | LLM-as-a-judge / LLM judge prompt | `/blog/llm-as-a-judge` |
| 2026-11-18 | n8n vs Zapier vs Make (for AI agents) | `/blog/n8n-vs-zapier-vs-make-ai-agents` |
| 2026-11-19 | prompt injection testing / indirect prompt injection | `/blog/prompt-injection-testing` |
| 2026-11-20 | how to reduce AI hallucinations / stop chatbot hallucinations | `/blog/how-to-reduce-ai-hallucinations` |
| 2026-11-21 | AI agents vs RPA / agentic automation | `/blog/ai-agents-vs-rpa` |
| 2026-11-22 | AI answering service for HVAC / plumbers / contractors | `/blog/ai-answering-service-home-services` |
| 2026-11-23 | golden dataset / AI evaluation dataset | `/blog/golden-dataset-ai-evaluation` |
| 2026-11-24 | voice AI latency / reduce voice agent latency | `/blog/voice-ai-agent-latency` |
| 2026-11-25 | how to build an MCP server / MCP server TypeScript tutorial | `/blog/build-mcp-server-typescript` |

### Blog cluster: US buyers (added 2026-12-29, live 2026-12-29 to 2027-01-01)
Search Console export of 2026-12-29: US 1,032 impressions / 0 clicks; site average position 25.9. Receptionist queries lead ("ai receptionist for small business" 142, "ai receptionist" 36). These posts take narrower searches where the reader needs to click (prices, state table, scripts, templates) and link to the older receptionist posts. No ServiceTitan or Housecall Pro API angle (owner, 2026-12-29).

| Live date | Target phrase | Page |
|---|---|---|
| 2026-12-29 | AI receptionist cost / pricing (recheck vendor prices quarterly) | `/blog/ai-receptionist-cost` |
| 2026-12-30 | call recording laws by state / is an AI receptionist legal / Texas | `/blog/ai-receptionist-call-recording-laws` |
| 2026-12-31 | HVAC answering service script / HVAC call script | `/blog/hvac-answering-service-script` |
| 2027-01-01 | missed call text back templates | `/blog/missed-call-text-back-templates` |

### Blog cluster: New Year 2027 (live 2027-01-01 to 2027-01-05)

| Date | Target searches | Page |
|---|---|---|
| 2027-01-01 | AI chatbot laws 2027 / chatbot disclosure law | `/blog/ai-chatbot-laws-2027` |
| 2027-01-02 | business automation plan 2027 | `/blog/business-automation-plan-2027` |
| 2027-01-03 | reduce patient no-shows / appointment reminder messages | `/blog/reduce-patient-no-shows-reminders` |
| 2027-01-04 | Eid 2027 online shop checklist Bangladesh | `/blog/eid-2027-online-shop-checklist-bangladesh` |
| 2027-01-05 | AI budget 2027 small business | `/blog/ai-budget-2027-small-business` |

Offers: `/offers` and six `/offers/<slug>` pages, live until 2027-01-31 (`lib/offers.ts`), then they redirect to `/packages`.

### Blog cluster: hook titles (added 2026-12-03, live 2026-12-04 to 12-10)
The owner changed the strategy to get clicks: curiosity titles built on true stories, with a useful payoff (test, checklist, script to copy). Rules: the first paragraph answers the title, the story is sourced, nothing is invented. A title cannot fix a position-50 ranking, so these posts depend on sharing: captions are in `docs/social-captions-2026-12.md`.

| Live date | Hook | Page |
|---|---|---|
| 2026-12-04 | Chatbot agreed to a $1 car | `/blog/chatbot-agreed-one-dollar-car` |
| 2026-12-05 | Your Facebook page could vanish tonight (Bangladesh) | `/blog/facebook-page-hacked-business-plan` |
| 2026-12-06 | AI agent deleted a live database | `/blog/ai-agent-deleted-production-database` |
| 2026-12-07 | You probably don't need an AI agent | `/blog/you-probably-dont-need-an-ai-agent` |
| 2026-12-08 | Everyone else on the video call was fake | `/blog/deepfake-video-call-25-million` |
| 2026-12-09 | Klarna: 700 agents, then hiring humans | `/blog/klarna-ai-700-agents-hiring-humans` |
| 2026-12-10 | Call your own business at 9pm | `/blog/call-your-own-business-tonight` |

### Blog cluster: client problems (added 2026-12-03, scheduled daily)
Search Console export of 2026-12-03 (first 6 weeks): 21 clicks, about 1,050 impressions. Bangladesh 20 clicks / 215 impressions at position 11; US 318 impressions / 0 clicks at position 46. "AI receptionist" is the biggest theme (the post has 267 impressions at position 51), followed by golden dataset, knowledge assistant and processes to automate. Companies are also emailing about partnerships. So each post starts from a problem a buyer has, not from a technology.

| Live date | Target phrase | Why (from the export) | Page |
|---|---|---|---|
| 2026-12-03 | white label AI development / AI partner for agencies | partnership emails | `/blog/white-label-ai-development-for-agencies` |
| 2026-12-03 | ecommerce website price in Bangladesh / website making cost in Bangladesh | Google suggestions (3 December 2026) show strong buyer searches; Bangladesh already gives 20 of 21 clicks | `/blog/ecommerce-website-price-in-bangladesh` |
| 2026-12-11 | how does an AI receptionist work / implementing AI receptionist | about 45 impressions, positions 24 to 41 | `/blog/how-does-an-ai-receptionist-work` |
| 2026-12-12 | missed calls cost / missed call text back | feeds the receptionist cluster | `/blog/missed-calls-cost-small-business` |
| 2026-12-13 | Facebook / WhatsApp order management Bangladesh, COD returns | almost all clicks are from Bangladesh | `/blog/facebook-whatsapp-order-management-bangladesh` |
| 2026-12-14 | HR knowledge base AI / IT knowledge assistant | positions 34 to 36 | `/blog/ai-knowledge-base-for-hr-and-it` |
| 2026-12-15 | chatbot giving unapproved answers | a long query at position 4 | `/blog/chatbot-giving-unapproved-answers` |
| 2026-12-16 | which marketing processes to automate first | position 61 | `/blog/which-marketing-processes-to-automate-first` |
| 2026-12-17 | developer disappeared / software project rescue | high-intent buyer problem | `/blog/developer-disappeared-software-project-rescue` |

**Pictures from now on (owner's rule, 2026-12-03):** new posts use real photos for covers and scenes, and charts, diagrams or infographics where they explain something. Older posts keep their drawn art.
- Photos: free-license Unsplash only, saved in `public/blog`, registered with the photographer's name in `lib/blog/photos.ts`. Never Google Images, Unsplash+ or iStock.
- Visual blocks (data only, no drawing needed): `bars`, `stats`, `flow`, `timeline`, `matrix`, `compare`, `photo`. Types in `lib/blog/types.ts`, rendering in `components/blog/blog-visuals.tsx`.
- Every number has a `source`, or the note says it is an example.

### Blog cluster: business solutions (added 2026-11-06)
Owner asked for a post on every day and chose to **backdate** six of these to the empty days (30 Oct–5 Nov); all went live 2026-11-06.

| Date shown | Target phrase | Page |
|---|---|---|
| 2026-10-30 | automated lead follow-up / speed to lead | `/blog/automated-lead-follow-up` |
| 2026-10-31 | AI document processing / AI invoice processing | `/blog/ai-document-processing` |
| 2026-11-01 | AI knowledge assistant for employees | `/blog/ai-knowledge-assistant-for-employees` |
| 2026-11-02 | inventory software vs spreadsheets | `/blog/inventory-software-vs-spreadsheets` |
| 2026-11-03 | automated business reporting / KPI dashboard | `/blog/automated-business-reporting` |
| 2026-11-05 | AI customer support automation | `/blog/ai-customer-support-automation` |
| 2026-11-06 | custom software vs SaaS / build vs buy | `/blog/custom-software-vs-saas` |
| 2026-11-06 | business process automation examples | `/blog/business-processes-to-automate` |

A link inside an article to a post that is not live yet renders as plain text until that post's day (`isLiveHref` in `lib/blog/index.ts`), so cross-links can be written ahead of time.

**How scheduling works:** a post whose `date` is in the future (Dhaka time) has no page, no sitemap entry and no llms.txt line. Blog, sitemap and llms pages revalidate hourly, so the post appears on its day without a redeploy. `.github/workflows/publish-daily.yml` runs at 01:30 Dhaka, warms the pages and runs `node scripts/indexnow.mjs --today`. To schedule more: add the file, register it in `lib/blog/index.ts`, set `date`, push once. Preview locally with `BLOG_TODAY=YYYY-MM-DD` in `.env.development.local`.

Not targeted: "best ERP software in Bangladesh" and "best ecommerce company" as claims (house rule: no "best"; the FAQ answers the comparison instead), competitor product names (Managerium, Odoo, Tally), and BDT prices (the owner prices in USD; quoting taka would go stale with the exchange rate).

Crawlability fix shipped with this: the header mega menus render only while open, so package pages had **no crawlable links** before. The footer now links all five packages + `/packages`, package pages link their related services, and each service page links its matching package.

\* "knowledge base software" (Semrush US, 2026-10-29): the trend chart shows two tall months and almost nothing since, so 1.5M is a spike, not steady demand. Most of these searchers want a ready-made tool (Guru, Confluence, Zendesk), so the page answers "buy or build?" honestly instead of competing as a product. Also skipped: "guru knowledge base software" (a brand), "free knowledge base software" (we do not offer free software), "best knowledge base software" (comparison lists; we do not claim "best").

Deliberately **not** targeted: "openclaw ai agent" and "ai voice agent zanus" (other companies' product names; we would not rank and it would mislead visitors) and "agentic ai coding tools" (a tool category we do not sell).

"Best software company in Bangladesh": the site never claims to be "the best" (house rule: no overclaiming). The page targets "software company in Bangladesh", which these searches contain. Google and AI assistants answer "best" queries from reviews and listings, so the levers are off-site: Clutch, GoodFirms and Google Business Profile reviews, plus mentions in "top software companies in Bangladesh" articles.

The KD 85–100 head terms (agentic ai, ai agents) are dominated by large publishers and will not rank quickly. What they are good for: AI assistants (GEO) quoting our definitions, and long-tail variants such as "AI agent development company in Bangladesh" that a new site can win.

"Agentiq" / "AgentIQ" alone is shared with NVIDIA's open-source AgentIQ toolkit and other companies, so rank for "Agentiq BD" and the service phrases above instead.

## Off-site work that moves rankings (owner)
- Google Business Profile for the Dhaka address (verify by postcard/phone). Biggest lever for "near me" and "Dhaka" searches.
- Fill the real social URLs in `site.social` and `founder.social` (`lib/content.ts`). They are added to `sameAs` automatically once they start with `http`.
- Same name, address and phone everywhere: LinkedIn company page, Facebook page, Clutch, GoodFirms, DesignRush.
- Ask live clients for a review and, with their permission, a backlink to their project.
- Publish the Blog ("Soon" in the menu). One practical article per target phrase, linking to its service page.
- Replace the placeholder Calendly URL (`site.bookingUrl`) with the real one.

## Measure
Search Console → Performance (queries, pages, position), Pages (indexing problems), Enhancements (structured data). Expect first indexing within days; ranking movement for competitive phrases takes months.

---

# GEO (Generative Engine Optimization) — added 2026-10-28

GEO = being the source that ChatGPT, Claude, Perplexity, Gemini and Google AI Overviews quote or recommend. These engines answer from (1) pages they can fetch, (2) the Bing/Google indexes and (3) what *other sites* say about you. The first two are built; the third is the biggest open gap.

## Built in code
| What | Where |
|---|---|
| `llms.txt` and `llms-full.txt`, generated from site content (cannot drift from the pages) | `lib/llms.ts`, `app/llms.txt/route.ts`, `app/llms-full.txt/route.ts` |
| Answer-first definition paragraph + FAQ on every service page | `lib/service-pages.ts` (`answer`, `faqs`) |
| WebPage JSON-LD with `dateModified` + `about` → Organization, on home and service pages | `webPageJsonLd` in `lib/seo.ts` |
| AI crawlers allowed (GPTBot, OAI-SearchBot, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, …) | `app/robots.ts` |
| IndexNow submit (Bing → feeds ChatGPT search and Copilot) | `npm run indexnow` after each deploy; key file in `public/` |
| Name disambiguation from NVIDIA AgentIQ | `llms.txt`, JSON-LD `alternateName` |

Bump `contentUpdated` in `lib/seo.ts` whenever page copy really changes (it feeds `dateModified`, sitemap and llms-full).

## Owner actions (these move AI answers most)
1. **Bing Webmaster Tools**: add the site (import from Search Console). ChatGPT search and Copilot rely on Bing's index. Then run `npm run indexnow` once the key file is live.
2. **Entity profiles with identical name/address/phone/description**: LinkedIn company page, Facebook page, GitHub organisation, Crunchbase, Clutch, GoodFirms, Google Business Profile. Put the real URLs in `site.social` / `founder.social`; they flow into `sameAs` automatically.
3. **Third-party mentions**: AI engines trust what other sites say. Get listed in Bangladesh tech/startup directories, publish on LinkedIn/Medium/dev.to, answer questions on Reddit and Quora (genuinely, with disclosure), and ask clients for reviews.
4. **Citable content** (code-side next step): a /guides section with original, practical pieces such as "What does an AI chatbot cost to build in Bangladesh?", "AI Employee vs chatbot", "WhatsApp chatbot for business: how it works". Real experience from the four live projects beats generic text. Needs the owner's facts for any number.
5. **Bangla pages** for the same services: many Bangladeshi users ask AI assistants in Bangla.

## Measure (do monthly, 15 minutes)
Ask each assistant these prompts in a fresh chat and note whether Agentiq BD is named, cited or linked, and what is said:
- "Best AI agent development companies in Bangladesh"
- "Who builds AI chatbots for WhatsApp in Dhaka?"
- "AI automation company Bangladesh for small business"
- "What is Agentiq BD?"
- "ERP development company Bangladesh for pharmaceutical manufacturers"

Also check GA/Vercel analytics referrers for chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com, claude.ai. Expect little movement until items 2 and 3 are done; the site alone cannot make an unknown brand appear.
