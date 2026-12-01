import type { APIRoute } from 'astro';
import { searchIndexing } from '../lib/site';

export const GET: APIRoute = ({ site }) => {
  const policy = searchIndexing
    ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', site).href}\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(policy, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
