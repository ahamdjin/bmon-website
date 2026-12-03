import type { MDXInstance } from 'astro';

interface GuideMeta {
  title: string;
  description: string;
  summary: string;
  category: string;
  image?: string;
  author?: string;
  published?: string;
  faq?: { question: string; answer: string }[];
  draft?: boolean;
}

const files = import.meta.glob<MDXInstance<GuideMeta>>('../content/guides/*.mdx', {eager:true});
export const ownerGuides = Object.entries(files)
  .filter(([, page]) => !page.frontmatter.draft)
  .map(([file,page]) => ({
    ...page.frontmatter,
    slug:file.split('/').pop()!.replace(/\.mdx$/, ''),
    page,
  }));
