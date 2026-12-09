import type { DefaultTreeAdapterTypes as Tree } from 'parse5';

export interface SolutionPageCopy {
  description: string;
  destination: string;
  sections: Record<string, {
    copy: Record<string, string>;
    artwork?: Record<string, { url: string; alt: string }>;
  }>;
}

const images = import.meta.glob<string>('../../highlevel/media/{features,solutions}/*.{webp,jpg,svg}', {
  query: '?inline',
  import: 'default',
  eager: true,
});

const children = (node: Tree.Node) => 'childNodes' in node ? node.childNodes : [];
const walk = (node: Tree.Node): Tree.Node[] => [node, ...children(node).flatMap(walk)];
const attr = (node: Tree.Element, name: string) => node.attrs.find(item => item.name === name)?.value;
function imageUrl(path: string) {
  const url = images['../../highlevel' + path];
  if (!url) throw new Error('Missing solution artwork: ' + path);
  return url;
}
function setArtwork(node: Tree.Element, url: string, alt = '') {
  node.attrs = node.attrs.filter(item => !['src', 'srcset', 'sizes', 'alt', 'loading', 'data-solution-image'].includes(item.name));
  node.attrs.push({ name: 'src', value: imageUrl(url) }, { name: 'alt', value: alt });
}
export function applySearchVisibilitySections(document: Tree.Document, sections: SolutionPageCopy['sections']) {
  for (const node of walk(document)) {
    if ('value' in node && node.nodeName === '#text' && node.value.includes('[[solution:')) {
      node.value = node.value.replace(/\[\[solution:(\w+)\.(\w+)\]\]/g, (_marker, section, key) => {
        const copy = sections[section]?.copy[key];
        if (copy === undefined) throw new Error('Missing solution copy: ' + section + '.' + key);
        return copy;
      });
    }

    if ('tagName' in node && node.tagName === 'img') {
      const key = attr(node, 'data-solution-image');
      if (!key) continue;
      const [section, name] = key.split('.');
      const artwork = sections[section]?.artwork?.[name];
      if (!artwork) throw new Error('Missing solution illustration: ' + key);
      setArtwork(node, artwork.url, artwork.alt);
      if (section === 'localBusinesses' && name === 'businessPhoto' && node.parentNode?.parentNode && 'attrs' in node.parentNode.parentNode) {
        node.parentNode.parentNode.attrs.push({ name: 'data-bmon-audience-art', value: '' });
      }
    }
  }
}

export function setSolutionCtaLinks(document: Tree.Document, destination: string) {
  const nodes = walk(document).filter((node): node is Tree.Element => 'tagName' in node);
  const base = nodes.find(node => node.tagName === 'base');
  const source = base && attr(base, 'href');
  if (base) base.attrs = base.attrs.filter(attribute => attribute.name !== 'href');

  for (const node of nodes) {
    if (node.tagName === 'a' && attr(node, 'data-bmon-audit') !== undefined) {
      const href = node.attrs.find(attribute => attribute.name === 'href');
      if (href) href.value = destination;
      continue;
    }
    if (!source) continue;
    for (const attribute of node.attrs) {
      if (['href', 'src'].includes(attribute.name) && attribute.value.startsWith('/') && !attribute.value.startsWith('/service-styles/')) {
        attribute.value = new URL(attribute.value, source).href;
      }
    }
  }
}
