import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog articles: one Markdown file per article in src/content/blog/. The file name is the URL slug
// (/blog/<file-name>). See docs/DEPLOY.md for the front-matter template.
export const BLOG_TOPICS = [
  'Regulatory',
  'Clinical',
  'Insurance coverage',
  'Global growth',
  'Company',
  'In the news',
] as const;

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    /** Short summary for cards and the line under the article title. */
    excerpt: z.string(),
    topic: z.enum(BLOG_TOPICS),
    /** Optional: only set when the real publication date is known (never guessed). */
    pubDate: z.coerce.date().optional(),
    /** Display order on the blog index when dates are missing (lower = first). */
    order: z.number().default(100),
    image: z.string(),
    imageAlt: z.string(),
    /** Hero image for the article page. Falls back to `image`. */
    heroImage: z.string().optional(),
    /** e.g. "HistoSonics press release". */
    source: z.string().optional(),
    /** Where the original press release lives. The press-release box only shows when set. */
    sourceUrl: z.string().url().optional(),
    /** Name of the outlet for the press-release box, e.g. "Business Wire". */
    sourceOutlet: z.string().optional(),
    keyFacts: z.array(z.object({ label: z.string(), value: z.string() })).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
