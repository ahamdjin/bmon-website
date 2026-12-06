// Work on server-rendered text only. Widget IDs, scripts and payment URLs are opaque.
const textAttributes = new Set(['alt','title','aria-label','placeholder','data-story-details','data-story-source','data-sending','data-success','data-error']);
export function visitCopy(node, transform) {
  if (['script','style','code','pre','noscript'].includes(node.tagName)) return;
  if (node.nodeName === '#text') node.value = replace(node.value);
  const metaName = node.attrs?.find(a => a.name === 'name' || a.name === 'property')?.value;
  for (const attr of node.attrs ?? []) {
    if (textAttributes.has(attr.name) || (attr.name === 'content' && ['description','og:title','og:description','og:image:alt','twitter:title','twitter:description'].includes(metaName))) {
      attr.value = replace(attr.value);
    }
  }
  for (const child of node.childNodes ?? []) visitCopy(child, transform);

  function replace(raw) {
    const text = raw.trim().replace(/\s+/g, ' ');
    if (!/[a-z]/i.test(text) || /^(https?:|mailto:|tel:)/i.test(text)) return raw;
    return raw.replace(/\S[\s\S]*\S|\S/, () => transform(text));
  }
}
