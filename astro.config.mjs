import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import mdx from '@astrojs/mdx';
import { defineConfig } from 'astro/config';
import routing from './vercel.json' with { type: 'json' };

const capturedSite = fileURLToPath(new URL('./highlevel/', import.meta.url));
const publicDir = fileURLToPath(new URL('./.bmon-public/', import.meta.url));
const assets = [
  'brand',
  'service-styles',
  'media/contact-los-angeles.webp',
  'media/contact',
  'media/features',
  'media/loudface-contact',
  'media/industries',
  'industries/restaurant/The AI Platform for Restaurants _ Owner_files',
  'media/highlevel-companies',
  'media/success-stories',
  'media/testimonials',
  'media/audit/tool-illustrations',
  'media/audit/ai-search-discovery.png',
  'media/audit/ai-search-discovery-mobile.png',
  'media/audit/closing-audit-owner.webp',
  'media/bmon-palette.svg',
  'media/bmon-explainer.mp4',
  'media/bmon-search-visibility-poster.webp',
  'media/local-ranking.jpg',
  'media/local-ranking.mp4',
  'media/walkthrough-contractor.webp',
  'preview.css',
  'preview.js',
  'navigation.js',
  'site-chrome.css',
  'buttons.css',
  'pages.css',
  'results',
];

export default defineConfig({
  site: process.env.BMON_SITE_URL || 'https://www.bmon.ai',
  output: 'static',
  trailingSlash: 'always',
  redirects: Object.fromEntries(routing.redirects.filter(({ source }) => source.endsWith('/')).map(({ source, destination }) => [source, { status: 308, destination }])),
  publicDir,
  integrations: [mdx(), {
    name: 'bmon-published-assets',
    hooks: {
      'astro:config:setup': async () => {
        await rm(publicDir, { recursive: true, force: true });
        for (const asset of assets) {
          const destination = join(publicDir, asset);
          await mkdir(dirname(destination), { recursive: true });
          await cp(join(capturedSite, asset), destination, { recursive: true });
        }
        const chartPage = join(publicDir, 'results/index.html');
        const charts = await readFile(chartPage, 'utf8');
        await writeFile(chartPage, charts
          .replace('· <!-- -->BMON</span>', '· <!-- -->Reference study</span>')
          .replace('<span>BMON · Reference results</span>', '<span>Published reference studies</span>'));
      },
    },
  }],
});
