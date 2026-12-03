import { parseFragment, type DefaultTreeAdapterMap } from 'parse5';

type Node = DefaultTreeAdapterMap['node'];
import type { IndustryHero } from './industry-pages';
const escape = (text: string) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

// Use the original hero structure, including its text rotation and phone surround.
export function renderIndustryHero(html: string, hero: IndustryHero) {
  const start = html.indexOf('<section class="section-hp-hero">');
  const end = html.indexOf('<section class="section-stories"', start);
  if (start < 0 || end < 0) throw new Error('Missing restaurant hero boundaries');
  const source = html.slice(start, end);
  const edits: { start: number; end: number; value: string }[] = [];
  function visit(node: Node) {
    if ('attrs' in node) {
      const classes = node.attrs.find(a => a.name === 'class')?.value.split(/\s+/) ?? [];
      let value;
      if (classes.includes('review-row')) {
        value = `<div class="review-row"><p class="h6">${escape(hero.label)}</p></div>`;
      } else if (node.tagName === 'h1') {
        const rotation = hero.rotate?.length ? ` data-rotating-words="${escape(hero.rotate.join(', '))}"` : '';
        value = `<h1 ${rotation ? 'data-rotating-title' : ''} class="h1 cc-home"><span class="text-color-muted">${escape(hero.lead)} </span><span${rotation} class="display-inline-block">${escape(hero.focus)}</span></h1>`;
      } else if (classes.includes('hp-input_form-block')) {
        value = '<div class="restaurant-audit-action"><a class="restaurant-audit-link bmon-action ba-primary" href="/audit/" data-audit-trigger>Get my free website audit <span class="audit-arrow" aria-hidden="true"><svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h13m-5-5 5 5-5 5"/></svg></span></a></div>';
      } else if (classes.includes('hp-hero_phone-screen')) {
        const poster = escape(hero.poster);
        const alt = escape(hero.alt);
        const screen = hero.video
          ? `<video muted playsinline loop preload="none" poster="${poster}" aria-label="${alt}"><source src="${escape(hero.video)}" type="video/mp4"></video>`
          : `<img src="${poster}" alt="${alt}" style="width:100%;height:100%;object-fit:cover">`;
        value = `<div class="hp-hero_phone-screen bmon-report">${screen}</div>`;
      }
      if (value !== undefined) {
        const loc = node.sourceCodeLocation!;
        edits.push({start:loc.startOffset,end:loc.endOffset,value});
        return;
      }
    }
    if ('childNodes' in node) node.childNodes.forEach(visit);
  }
  visit(parseFragment(source,{sourceCodeLocationInfo:true}));
  if (edits.length !== 4) throw new Error('Unexpected restaurant hero markup');
  let result = source;
  for (const edit of edits.reverse()) result = result.slice(0,edit.start)+edit.value+result.slice(edit.end);
  return result;
}
