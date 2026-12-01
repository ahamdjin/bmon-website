import type { APIRoute } from 'astro';
import { capturedPage } from '../lib/captured-page';
import homepage from '../../highlevel/index.html?raw';

export const GET: APIRoute = () => new Response(capturedPage(homepage, true).baseCss, {
  headers: { 'Content-Type': 'text/css; charset=utf-8' },
});
