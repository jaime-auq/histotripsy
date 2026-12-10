// robots.txt: lets search engines crawl everything and points them to the sitemap.
// The sitemap address follows SITE_URL / BASE_PATH, so it stays right when the domain changes.
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const basePrefix = import.meta.env.BASE_URL.replace(/\/$/, '');
  const sitemap = new URL(`${basePrefix}/sitemap.xml`, site).href;
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
