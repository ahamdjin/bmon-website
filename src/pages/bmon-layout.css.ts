import type { APIRoute } from 'astro';
import { homepageStyles } from '../lib/captured-page';
import homepage from '../../highlevel/index.html?raw';

export const GET: APIRoute = () => new Response(homepageStyles(homepage).baseCss, {
  headers: { 'Content-Type': 'text/css; charset=utf-8' },
});
