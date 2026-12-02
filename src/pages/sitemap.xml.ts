import type { APIRoute } from 'astro';
import { publishedIndustries, publishedIndustryGuides } from '../lib/industry-pages';
import { publicPaths, searchIndexing } from '../lib/site';

export const GET: APIRoute = async ({ site }) => {
  const pages = searchIndexing ? new Set([...publicPaths, ...(await publishedIndustries()).map(entry => entry.path), ...(await publishedIndustryGuides()).map(guide=>`/guides/${guide.slug}/`)]) : [];
  const entries = Array.from(pages).map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
