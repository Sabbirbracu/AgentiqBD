/**
 * Blog article shape. Bodies are structured blocks (not raw HTML) so the article page controls every style,
 * and headings feed the table of contents automatically.
 *
 * Inline text supports three marks: **bold**, `code` and [link text](/path or https://…).
 */

export type BlogArtId =
  | 'intro'
  | 'agent-loop'
  | 'build'
  | 'offline'
  | 'compare'
  | 'rag'
  | 'guardrails'
  | 'process'
  | 'phone'
  | 'testing'
  | 'metrics'
  | 'rag-eval'
  | 'checklist'
  | 'voice-test'
  | 'monitoring'
  | 'cost'
  | 'global'
  | 'mcp'
  | 'commerce'
  | 'roi'
  | 'vetting'
  | 'receptionist'
  | 'leads'
  | 'documents'
  | 'knowledge'
  | 'inventory'
  | 'dashboard'
  | 'support'
  | 'build-buy'
  | 'automations';

/**
 * A real photo (cover or in-article). Register each one in lib/blog/photos.ts with its photographer and page, so the
 * licence record is always right. Files live in public/blog.
 */
export type BlogPhoto = {
  src: string;
  /** Describes what is in the picture (screen readers and image search). */
  alt: string;
  width: number;
  height: number;
  /** Photographer and the photo's page on the source site. Our licence record only; not shown on the site. */
  credit: string;
  creditUrl: string;
  source: string;
};

/** Covers are a photo for new posts (since 2026-12-03); older posts keep their drawn illustration. */
export type BlogCover = BlogArtId | BlogPhoto;

export type VisualSource = { label: string; href: string };

/** Shared by every chart, diagram and infographic block: a title above, an optional note and source below. */
type Visual = { title: string; note?: string; source?: VisualSource };

export type BlogCategory = 'Company' | 'Guides' | 'Engineering' | 'Lessons' | 'Strategy';

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'steps'; items: { title: string; text: string }[] }
  | { type: 'quote'; text: string; cite?: string }
  | { type: 'callout'; tone: 'note' | 'tip' | 'warning'; title: string; text: string }
  | { type: 'code'; lang: string; code: string; caption?: string }
  | { type: 'table'; head: string[]; rows: string[][]; caption?: string }
  | { type: 'figure'; art: BlogArtId; caption: string }
  | { type: 'photo'; photo: BlogPhoto; caption?: string; fit?: 'natural' }
  /** Horizontal bar chart of one measure. `hot` marks the bars the story is about; the rest are grey. */
  | ({ type: 'bars'; unit?: string; prefix?: string; items: { label: string; value: number; hot?: boolean }[] } & Visual)
  /** Big-number infographic, 2 to 4 tiles. */
  | ({ type: 'stats'; items: { value: string; label: string }[] } & Visual)
  /** Process diagram: nodes joined by arrows, optionally ending in a decision with 2 or 3 outcomes. */
  | ({ type: 'flow'; nodes: { title: string; text: string; hot?: boolean }[]; outcomes?: { when: string; then: string; hot?: boolean }[] } & Visual)
  /** Gantt-style timeline on one shared axis, e.g. the seconds of a call or the days of a project. */
  | ({ type: 'timeline'; unit: string; total: number; ticks: number[]; rows: { label: string; start: number; end: number; hot?: boolean }[] } & Visual)
  /** 2×2 matrix. x and y run 0–100; points are numbered and named in the legend below, so nothing overlaps on phones. */
  | ({ type: 'matrix'; x: [low: string, high: string]; y: [low: string, high: string]; quadrant: string; points: { label: string; x: number; y: number; hot?: boolean }[] } & Visual)
  /** Side-by-side infographic, e.g. before and after. The left column gets crosses, or people icons with `leftIs: 'human'`. */
  | ({ type: 'compare'; leftIs?: 'human'; left: { title: string; items: string[] }; right: { title: string; items: string[] } } & Visual);

export type Post = {
  slug: string;
  title: string;
  /** Search title when the display title is too long for a results page. */
  metaTitle?: string;
  excerpt: string;
  category: BlogCategory;
  tags: string[];
  keywords: string[];
  /** ISO date (YYYY-MM-DD). */
  date: string;
  updated?: string;
  cover: BlogCover;
  /** "Summary" box at the top of the article; also used in llms-full.txt. */
  takeaways: string[];
  /** Slug from lib/offers.ts. While the offers run, it replaces the closing call to action of the article. */
  offer?: string;
  /** Service page ids (lib/service-pages.ts) this article supports; shown in the sidebar. */
  services: string[];
  body: Block[];
  /**
   * Question-and-answer pairs shown after the body as "Frequently asked questions" and emitted as FAQPage JSON-LD.
   * Write each answer so it makes sense on its own (search snippets and AI assistants quote them out of context).
   */
  faq?: { q: string; a: string }[];
};
