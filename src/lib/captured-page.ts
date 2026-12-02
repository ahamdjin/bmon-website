import { parse, serialize, serializeOuter, type DefaultTreeAdapterTypes } from 'parse5';

type Node = DefaultTreeAdapterTypes.Node;
type Element = DefaultTreeAdapterTypes.Element;
type ParentNode = DefaultTreeAdapterTypes.ParentNode;

function isElement(node: Node): node is Element {
  return 'tagName' in node;
}

function attribute(element: Element, name: string) {
  return element.attrs.find((attribute) => attribute.name === name)?.value;
}

function elementInside(parent: ParentNode, tag: string): Element {
  const match = parent.childNodes.find((node): node is Element => isElement(node) && node.tagName === tag);
  if (!match) throw new Error(`The source document is missing <${tag}>.`);
  return match;
}

export function homepageStyles(source: string) {
  const headEnd = source.indexOf('</head>');
  if (headEnd < 0) throw new Error('Missing homepage style source');
  const html = elementInside(parse(source.slice(0,headEnd + 7)), 'html');
  const head = elementInside(html, 'head');
  const baseStyle = elementInside(head, 'style');
  const styles = head.childNodes.flatMap((node) => {
    if (!isElement(node)) return [];
    if (node === baseStyle) return ['<link rel="stylesheet" href="/bmon-layout.css">'];
    if (node.tagName === 'style') return [serializeOuter(node)];
    if (node.tagName === 'link' && ['preconnect', 'stylesheet'].includes(attribute(node, 'rel') || '')) {
      return [serializeOuter(node)];
    }
    return [];
  }).join('\n');

  return { styles, baseCss: serialize(baseStyle) };
}
