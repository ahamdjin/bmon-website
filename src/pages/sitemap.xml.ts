import type { APIRoute } from 'astro';
import { publishedIndustries, publishedIndustryGuides } from '../lib/industry-pages';
import { solutions } from '../data/solutions';
import { publicPaths, searchIndexing } from '../lib/site';

export const GET: APIRoute = async ({ site }) => {
  const pages = searchIndexing ? new Set([...publicPaths, ...solutions.map(service => service.href), ...(await publishedIndustries()).map(entry => entry.path), ...(await publishedIndustryGuides()).map(guide=>`/guides/${guide.slug}/`)]) : [];
  const canonical = Array.from(pages).filter(path=>!['/contact/', '/booking/'].includes(path));
  const paths = canonical.flatMap(path=>path === '/checkout/' ? [path] : [path,'/ko'+path,'/zh'+path]);
  const entries = paths.map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
