import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

const capturedSite = fileURLToPath(new URL('./highlevel/', import.meta.url));
const publicDir = fileURLToPath(new URL('./.bmon-public/', import.meta.url));
const assets = [
  'brand',
  'media/features',
  'media/highlevel-companies',
  'media/success-stories',
  'media/testimonials',
  'media/audit/ai-search-discovery.png',
  'media/audit/ai-search-discovery-mobile.png',
  'media/audit/closing-audit-owner.webp',
  'media/bmon-explainer.mp4',
  'media/bmon-search-visibility-poster.webp',
  'media/local-ranking.jpg',
  'media/local-ranking.mp4',
  'media/walkthrough-contractor.webp',
  'preview.css',
  'preview.js',
  'pages.css',
  'results',
];

export default defineConfig({
  site: process.env.BMON_SITE_URL || 'https://www.bmon.ai',
  output: 'static',
  trailingSlash: 'always',
  publicDir,
  integrations: [{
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
