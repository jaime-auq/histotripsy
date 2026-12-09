// Helpers for the blog (src/content/blog). Used by the index and the article template.
import { getCollection, type CollectionEntry } from 'astro:content';

export type Article = CollectionEntry<'blog'>;

/** All published articles, in display order: `order` first, then newest date. Drafts only show in dev. */
export async function getArticles(): Promise<Article[]> {
  const all = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => {
    if (a.data.order !== b.data.order) return a.data.order - b.data.order;
    return (b.data.pubDate?.getTime() ?? 0) - (a.data.pubDate?.getTime() ?? 0);
  });
}

export const articleUrl = (a: Article) => `/blog/${a.id}`;

/** "4 min read", from the Markdown body (about 200 words per minute). */
export function readingTime(a: Article): string {
  const words = (a.body ?? '').replace(/<!--[\s\S]*?-->/g, '').split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

const fmt = (d: Date, month: 'short' | 'long') =>
  d.toLocaleDateString('en-US', { month, day: 'numeric', year: 'numeric', timeZone: 'UTC' });
export const shortDate = (d: Date) => fmt(d, 'short');
export const longDate = (d: Date) => fmt(d, 'long');

/** Up to `count` related articles: same topic first, then the rest in display order. */
export function relatedArticles(current: Article, all: Article[], count = 3): Article[] {
  const others = all.filter((a) => a.id !== current.id);
  const same = others.filter((a) => a.data.topic === current.data.topic);
  const rest = others.filter((a) => a.data.topic !== current.data.topic);
  return [...same, ...rest].slice(0, count);
}

/** Lowercase-dashed value for data attributes and anchors, e.g. "Insurance coverage" -> "insurance-coverage". */
export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
