import type { MDXInstance } from 'astro';

export const languages = { en: 'English', ko: '한국어', zh: '简体中文' } as const;
export type Language = keyof typeof languages;
export const languageTag = (lang: Language) => lang === 'zh' ? 'zh-Hans' : lang;
export const languagePath = (lang: Language, path: string) => (lang === 'en' ? '' : '/' + lang) + path;

type Messages = Record<string,string>;
const files = import.meta.glob<MDXInstance<{ messages: Messages }>>('../../content/pages/**/*.mdx');
const prefix = '../../content/pages/';
const fileFor = (lang: Language, name: string) => prefix + lang + '/' + name + '.mdx';
const aliases: Record<string, string> = { '/contact/': '/contactform/', '/booking/': '/calendar/' };
const nameFor = (path: string) => (aliases[path] ?? path).replace(/^\/|\/$/g, '') || 'home';
export const pagePaths = new Set(Object.keys(files)
  .filter(file => file.startsWith(prefix+'en/') && !file.endsWith('/_shared.mdx'))
  .map(file => file.slice((prefix+'en/').length,-4))
  .map(name => name === 'home' ? '/' : '/' + name + '/'));

export async function messagesFor(lang: Language, path: string) {
  const [shared,page] = await Promise.all(['_shared', nameFor(path)].map(async name => {
    const load = files[fileFor(lang,name)];
    if (!load) throw new Error('Missing ' + lang + ' content for ' + name);
    return (await load()).frontmatter.messages;
  }));
  return {...shared,...page};
}
