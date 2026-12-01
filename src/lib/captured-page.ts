import { parse, parseFragment, serialize, serializeOuter, type DefaultTreeAdapterTypes } from 'parse5';
import { capturedTrialUrl, trialSignupUrl } from './site';

type Node = DefaultTreeAdapterTypes.Node;
type Element = DefaultTreeAdapterTypes.Element;
type ParentNode = DefaultTreeAdapterTypes.ParentNode;

const previewOnly = new Set([
  'button-Qdq8mA0qoJ_btn', // Original trial popup trigger.
  'nav-menu-popup', // The captured navigation is replaced by BMON's header.
]);

const homepageCopy = new Map([
  ['ATTENTION AGENCY OWNERS WORLDWIDE', 'FOR LOCAL SERVICE BUSINESSES'],
  [
    'CRM, funnels, websites, conversations, calendars, automation and AI in one place, built for agencies and the businesses they serve.',
    'Show up in Google and AI answers, capture more inquiries, and follow up while leads are still warm.',
  ],
]);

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

function setStaticCounterValue(counter: Element) {
  const [spacer, animated] = counter.childNodes.filter(isElement);
  const total = spacer?.childNodes[0];
  const value = animated?.childNodes[0];
  if (total?.nodeName === '#text' && 'value' in total &&
      value?.nodeName === '#text' && 'value' in value) {
    animated.attrs.push({ name: 'data-counter-start', value: value.value.trim() });
    value.value = total.value;
  }
}

function prepareBody(parent: ParentNode, homepage: boolean, headings = { seen: false }) {
  parent.childNodes = parent.childNodes.filter((node) => {
    if (node.nodeName === '#comment') return false;
    if (homepage && node.nodeName === '#text' && 'value' in node) {
      node.value = homepageCopy.get(node.value.trim()) ?? node.value;
    }
    if (!isElement(node)) return true;
    const id = attribute(node, 'id');
    if (homepage && id && previewOnly.has(id)) return false;

    if (homepage) {
      const classes = attribute(node, 'class')?.split(/\s+/) ?? [];
      if (classes.includes('nuxt-route-announcer')) return false;
      if (classes.includes('counter-value-section')) setStaticCounterValue(node);
      const linksToTrial = attribute(node, 'href') === capturedTrialUrl;
      if (attribute(node, 'data-official-trial') !== undefined || linksToTrial) {
        node.tagName = node.nodeName = 'a';
        node.attrs = node.attrs.filter(({ name }) => !['href', 'data-official-trial', 'type'].includes(name));
        node.attrs.push({ name: 'href', value: trialSignupUrl });
      }

      if (node.tagName === 'h1') {
        if (headings.seen) node.tagName = node.nodeName = 'h3';
        headings.seen = true;
      }

      if (id === 'loudface-results') {
        node.childNodes.push(...parseFragment(
          '<p class="bmon-reference-source">Reference charts show published third-party case studies. <a href="https://www.loudface.co/">View the original research and case studies.</a></p>',
        ).childNodes);
      }
    }

    prepareBody(node, homepage, headings);
    return true;
  });
}

export function capturedPage(source: string, homepage = false) {
  const document = parse(source);
  const html = elementInside(document, 'html');
  const head = elementInside(html, 'head');
  const body = elementInside(html, 'body');
  const baseStyle = homepage ? elementInside(head, 'style') : undefined;

  prepareBody(body, homepage);

  const styles = head.childNodes.flatMap((node) => {
    if (!isElement(node)) return [];
    if (node === baseStyle) return ['<link rel="stylesheet" href="/bmon-layout.css">'];
    if (node.tagName === 'style') return [serializeOuter(node)];
    if (node.tagName === 'link' && ['preconnect', 'stylesheet'].includes(attribute(node, 'rel') || '')) {
      return [serializeOuter(node)];
    }
    return [];
  }).join('\n');

  return { styles, body: serialize(body), baseCss: baseStyle ? serialize(baseStyle) : '' };
}
