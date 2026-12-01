# BMON Website

The Astro build prepares the BMON homepage, Contact, and Privacy Policy as static HTML. It uses the edited pages in [highlevel/](highlevel/) and serves JavaScript for the interactive controls.

## Build and preview

Use Node.js 22.23.4 or newer.

```sh
npm ci
npm run build
npm run preview -- --host 127.0.0.1 --port 8767
```

The production files are in `dist/`. The canonical origin defaults to `https://www.bmon.ai` and can be set at build time with `BMON_SITE_URL`. Vercel preview builds and Astro development pages opt out of indexing.

## Domain cutover

The public BMON site also serves translated pages, industry pages, the contact form, and terms. A same-domain cutover needs a routing plan that keeps those URLs working on the existing origin or brings them into this build. The [current public sitemap](https://www.bmon.ai/sitemap.xml) is the source for those URLs. The Astro sitemap lists the three pages built here.

The homepage includes the 14-day trial and pricing from the preview. Set `BMON_TRIAL_URL` at build time to change the trial signup destination. By default, the build uses the original trial link from the reference preview.

## Reference preview

From the repository root, run:

```sh
python3 -m http.server 8766 --bind 127.0.0.1 --directory highlevel
```

Open [the BMON homepage preview](http://127.0.0.1:8766/).

## Reference previews

- [bmon/](bmon/) contains the earlier standalone BMON homepage draft.
- [loudface/](loudface/) contains the LoudFace reference capture.
