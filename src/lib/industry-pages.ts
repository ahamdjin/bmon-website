import type { MDXInstance } from 'astro';
import {industryGuideSlug, type IndustryGuide} from './industry-guides';

export interface IndustryHero {
  label: string;
  lead: string;
  focus: string;
  rotate?: string[];
  poster: string;
  alt: string;
  video?: string;
}
interface IndustryMeta {
  title: string;
  description: string;
  hero: IndustryHero;
  draft?: boolean;
  footerAudit?: boolean;
}
const files = import.meta.glob<MDXInstance<IndustryMeta> & {guides?:IndustryGuide[]}>('../content/industries/*.mdx');
export const industries = Object.entries(files).map(([file, load]) => {
  const slug = file.split('/').pop()!.replace(/\.mdx$/, '');
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error(`Use a lowercase industry filename: ${file}`);
  const path = slug === 'chiropractor-marketing' ? '/chiropractor-marketing/' : `/industries/${slug}/`;
  return {slug, path, load};
});
export async function publishedIndustries() {
  const pages = await Promise.all(industries.map(async entry => ({...entry, page: await entry.load()})));
  return pages.filter(({page}) => !page.frontmatter.draft);
}

export async function publishedIndustryGuides() {
  const industries = await publishedIndustries();
  return industries.flatMap(({slug,path,page}) => (page.guides ?? []).map(guide => ({
    ...guide,
    slug: industryGuideSlug(slug, guide.id),
    description: guide.intro,
    takeaway: 'Try this with your team',
    backHref: path+'#restaurant-guides',
    backLabel: 'Back to free guides',
  })));
}
