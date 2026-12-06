# BMON Website

The Astro build serves the English, Korean, and Simplified Chinese BMON website as static HTML. The homepage sections, navigation, footer, reviews, forms, and industry landing pages use Astro components under `src/components/`. English page content lives in `src/data/landing/`.

## Build and preview

Use Node.js 22.23.4 or newer.

```sh
npm ci
npm run build
npm run preview -- --host 127.0.0.1 --port 8767
```

The production files are in `dist/`. The canonical origin defaults to `https://www.bmon.ai` and can be set at build time with `BMON_SITE_URL`. Vercel preview builds and Astro development pages opt out of indexing.

## Localized pages

The English Astro pages and components provide the layout for all three languages. Edit a translation in `src/content/pages/{en,ko,zh}/`. For example, `ko/pricing.mdx` contains the Korean pricing copy and `ko/_shared.mdx` contains wording used on multiple pages. Each message key matches the original English wording. Keep the key when editing a translation. When changing source wording in a template, update its keys in all three languages.

Each English page MDX file registers a route. Add matching files in all three languages when adding a page. Shared plan prices, payment URLs, form IDs, images and video live in the original components. Hosted checkout and form fields are managed in HighLevel. The contact and booking aliases share their copy with `contactform.mdx` and `calendar.mdx`. The language links in the footer open the equivalent page. After building, run `node scripts/check-locales.mjs` to verify route coverage, language links and hosted destinations. Localized legacy checkout routes redirect to the corresponding pricing page.

## Domain cutover

The build covers the 16 English URLs in the [live sitemap](https://www.bmon.ai/sitemap.xml), plus `/contact/`, `/booking/`, and `/trial/`. The contact and booking aliases point to the original URLs as their canonicals. Korean and Simplified Chinese use the same paths under `/ko/` and `/zh/`.

Booking and paid checkout embed BMON’s hosted widgets. The default trial form sends a trial request to the contact integration. Set `BMON_TRIAL_URL` to a verified HTTPS signup URL at build time to enable direct trial signup.

The earthwork hero uses [Detroit Publishing Company’s Livingstone Channel photograph](https://www.loc.gov/resource/det.4a23436/) from the Library of Congress. The surveying page features the [Moyie River boundary survey](https://www.loc.gov/pictures/item/2003652696/). The chiropractic examples are portfolio images from BMON’s live page. The other industry hero illustrations were created for this design. Shared product visuals live in `highlevel/media/features/`.

## Reference preview

From the repository root, run:

```sh
python3 -m http.server 8766 --bind 127.0.0.1 --directory highlevel
```

Open [the BMON homepage preview](http://127.0.0.1:8766/).

## Reference previews

- [bmon/](bmon/) contains the earlier standalone BMON homepage draft.
- [loudface/](loudface/) contains the LoudFace reference capture.

## Local conversion check

With the built site served on port 8767, run `node scripts/check-conversion.cjs` in an environment with Playwright and Chrome. Set `PLAYWRIGHT_MODULE` to an existing Playwright module path if needed. To capture desktop and mobile screenshots, set `BMON_SCREENSHOTS` to an output directory. The check opens each English industry page, follows its audit link, exercises the restaurant form against an intercepted response, and checks the message and booking choices on Contact.

## Add an industry landing page

Copy `src/content/industries/florist-example.mdx` to `src/content/industries/<industry-name>.mdx`. The filename determines the URL, for example `plumbing.mdx` becomes `/industries/plumbing/`. Set the title, description, hero wording, and phone artwork in the frontmatter. Use a site-relative image path for `poster`. The MP4 `video` and list of rotating phrases are optional.

Write the body in MDX. The template supplies the BMON navigation, phone hero, audit popup, and footer. Use `<Beliefs>` for titled points, `<Features>` for four illustrated or animated tabs, and `<Closing>` for the final call to action. See `restaurant.mdx` for a full composition, including optional restaurant-specific sections. Put industry media in `highlevel/media/industries/` and reference it from `/media/industries/`.

Remove `draft: true` when the page should appear in local builds and the production sitemap. Run `npm run build` and preview the URL. A published MDX file takes precedence over an older landing record at the same industry URL.

## Industries menu photography

The desktop menu uses illustrative stock photography under the [Pexels License](https://www.pexels.com/license/). The preview files are cropped and compressed to WebP.

- [Asbestos Testing](https://www.pexels.com/photo/a-person-wearing-personal-protective-equipment-looking-through-a-microscope-8533035/) uses a laboratory testing photo.
- [Demolition](https://www.pexels.com/photo/a-building-being-demolished-11521973/)
- [Land Surveying](https://www.pexels.com/photo/engineering-equipment-in-close-up-shot-13279686/)
- [Earthwork](https://www.pexels.com/photo/view-of-heavy-machinery-preparing-the-ground-for-building-17168924/)
- [Property Management](https://www.pexels.com/photo/modern-apartment-building-exterior-31656146/)
- [Restaurants](https://www.pexels.com/photo/cook-working-in-kitchen-at-restaurant-24357592/)
- [Chiropractic Practices](https://www.pexels.com/photo/crop-anonymous-chiropractor-examining-spine-of-fit-lady-in-hospital-4506110/)
- [Contractors](https://www.pexels.com/photo/a-man-and-a-woman-wearing-hard-hats-talking-at-the-construction-site-8961030/)
