import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parse } from 'parse5';
import routing from '../vercel.json' with { type: 'json' };

const entries = (await readdir('src/content/pages/en', { recursive: true }))
  .filter(name => name.endsWith('.mdx') && name !== '_shared.mdx')
  .map(name => name === 'home.mdx' ? '/' : '/' + name.slice(0, -4) + '/');
const staticRedirects = routing.redirects.filter(({ source }) => source.endsWith('/'));
const redirectPaths = new Set(staticRedirects.map(({ source }) => source));
const builtPages = (await readdir('dist', { recursive: true }))
  .filter(name => /(?:^|\/)index\.html$/.test(name) && !/^(ko|zh)\//.test(name))
  .map(name => '/' + name.slice(0, -'index.html'.length))
  .filter(path => !redirectPaths.has(path));
assert.deepEqual([...entries].sort(), builtPages.sort(), 'Every English page needs an MDX entry');
const sites = ['en', 'ko', 'zh'];
const prefix = lang => lang === 'en' ? '' : '/' + lang;
const tag = lang => lang === 'zh' ? 'zh-Hans' : lang;

function elements(node) {
  return [node, ...(node.childNodes ?? []).flatMap(elements)];
}
const attr = (node, key) => node.attrs?.find(a => a.name === key)?.value;
const vendors = nodes => [...new Set(nodes.flatMap(n =>
  ['href', 'src', 'data-src'].map(key => attr(n, key)).filter(url => url?.startsWith('https://link.bmon.ai/'))
))].sort();

for (const path of entries) {
  let englishVendors;
  for (const lang of sites) {
    const local = prefix(lang) + path;
    const html = await readFile(join('dist', local, 'index.html'), 'utf8');
    const nodes = elements(parse(html));
    if (path === '/checkout/' && lang !== 'en') {
      assert(html.includes(prefix(lang) + '/pricing/'), local);
      continue;
    }
    if (lang === 'en') englishVendors = vendors(nodes);
    else assert.deepEqual(vendors(nodes), englishVendors, local + ' hosted links');
    if (path === '/results/') continue;
    assert.equal(attr(nodes.find(n => n.tagName === 'html'), 'lang'), tag(lang), local);
    if (path === '/checkout/') continue;
    const canonical = ({ '/contact/': '/contactform/', '/booking/': '/calendar/' })[path] ?? path;
    const target = nodes.find(n => attr(n, 'rel') === 'canonical');
    assert.equal(new URL(attr(target, 'href')).pathname, prefix(lang) + canonical, local);
    for (const other of sites) {
      const alternate = nodes.find(n => n.tagName === 'link' && attr(n, 'hreflang') === tag(other));
      assert.equal(new URL(attr(alternate, 'href')).pathname, prefix(other) + canonical, local);
      const link = nodes.find(n => attr(n, 'data-language-link') === other);
      assert.equal(attr(link ?? {}, 'href'), prefix(other) + path, local + ' footer');
    }
  }
}
for (const { source, destination } of staticRedirects) {
  const html = await readFile(join('dist', source, 'index.html'), 'utf8');
  const nodes = elements(parse(html));
  assert.ok(nodes.some(node => attr(node, 'http-equiv') === 'refresh' && attr(node, 'content')?.endsWith(destination)), source + ' redirect');
}

console.log('Verified localized routes, alternate links, language switches, and BMON payment and widget URLs for ' + entries.length + ' page paths.');
