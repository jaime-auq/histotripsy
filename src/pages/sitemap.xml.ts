// sitemap.xml: every public page, so search engines can find them. Pages come from src/pages
// (new .astro files are picked up automatically) and articles from src/content/blog.
// No <lastmod> dates: we do not invent publication dates.
import type { APIRoute } from 'astro';
import { articleUrl, getArticles } from '../lib/blog';

// Pages that should not be listed: the 404, the article template (the real articles are added below),
// and the two legal placeholders. TODO(client): remove 'privacy-policy' and 'terms' once the real text is in.
const skip = ['404', 'blog/[slug]', 'privacy-policy', 'terms'];

export const GET: APIRoute = async ({ site }) => {
  const basePrefix = import.meta.env.BASE_URL.replace(/\/$/, '');

  const pagePaths = Object.keys(import.meta.glob('./**/*.astro'))
    .map((file) => file.replace(/^\.\//, '').replace(/\.astro$/, ''))
    .filter((name) => !skip.includes(name))
    .map((name) => (name === 'index' ? '/' : `/${name.replace(/\/index$/, '')}/`));

  const articlePaths = (await getArticles()).map((article) => `${articleUrl(article)}/`);

  const urls = [...pagePaths.sort(), ...articlePaths].map((path) => new URL(`${basePrefix}${path}`, site).href);

  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n') +
    `\n</urlset>\n`;

  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
