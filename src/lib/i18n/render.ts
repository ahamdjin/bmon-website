import {parse,parseFragment,serialize} from 'parse5';
import {interactiveCopy} from './runtime';
import {visitCopy} from './html.mjs';
import {languagePath,languageTag,messagesFor,pagePaths,type Language} from './catalog';

export async function renderLanguage(html: string, lang: Language, path: string, site: URL) {
  const messages = await messagesFor(lang,path);
  const document = parse(html);
  const translate = (s: string) => {
    const prompt = /^Summarize BMON’s guide “(.+)” and list the first three steps I should take\. (https?:\/\/\S+)$/.exec(s);
    if (prompt && lang !== 'en') {
      const title = messages[prompt[1]] ?? prompt[1];
      const url = new URL(languagePath(lang, path), site).href;
      return lang === 'ko' ? `BMON 가이드 「${title}」를 요약하고 먼저 할 일 세 가지를 알려 주세요. ${url}`
        : `请总结 BMON 指南《${title}》，并列出我应该先做的三件事。${url}`;
    }
    return messages[s] ?? s;
  };
  visitCopy(document,translate);
  function visit(node: any) {
    const attrs = node.attrs ?? [];
    const attr = (key:string) => attrs.find((a:{name:string}) => a.name === key);
    if (node.tagName === 'head' && lang !== 'en') {
      const copy = Object.fromEntries(interactiveCopy(path).map(key=>[key,translate(key)]));
      const json = JSON.stringify(copy).replace(/</g,'\\u003c');
      node.childNodes.push(...parseFragment('<script type="application/json" id="bmon-ui-copy">'+json+'</script>').childNodes);
    }
    if (node.tagName === 'html') attr('lang').value = languageTag(lang);
    if (lang !== 'en' && attr('data-ai-headline')) {
      const headline = translate('Get found by {AI}');
      const [before, after] = headline.split('{AI}');
      if (after !== undefined) {
        const prefix = node.childNodes.find((child: any) => child.tagName === 'span');
        prefix.childNodes[0].value = before;
        node.childNodes.push({nodeName: '#text', value: after, parentNode: node});
      }
    }
    if (attr('data-rotating-words')) {
      const words = attr('data-rotating-words');
      words.value = words.value.split(',').map((word:string)=>translate(word.trim())).join(', ');
    }
    if (node.tagName === 'iframe' && attr('srcdoc')) {
      const translateSolution = attr('data-solution-copy');
      const destination = attr('data-solution-destination')?.value;
      if (translateSolution || (lang !== 'en' && destination)) {
        const inner = parse(attr('srcdoc').value);
        if (translateSolution) visitCopy(inner, translate);
        if (lang !== 'en' && destination) {
          const updateDestination = (element: any) => {
            if (element.tagName === 'a' && element.attrs.some((item: any) => item.name === 'data-bmon-audit')) {
              const href = element.attrs.find((item: any) => item.name === 'href');
              if (href) href.value = languagePath(lang, destination);
            }
            for (const child of element.childNodes ?? []) updateDestination(child);
          };
          updateDestination(inner);
        }
        attr('srcdoc').value = serialize(inner);
      }
      attr('srcdoc').value = attr('srcdoc').value.replace('<html lang="en">','<html lang="'+languageTag(lang)+'">');
    }
    // Relative assets must resolve from the English template’s URL in every locale.
    for (const name of ['src', 'poster', ...(node.tagName === 'image' || node.tagName === 'link' ? ['href'] : [])]) {
      const asset = attr(name);
      if (asset && asset.value && !/^(?:[a-z]+:|[/#])/i.test(asset.value)) {
        const url = new URL(asset.value, new URL(path, site));
        asset.value = url.pathname + url.search + url.hash;
      }
    }
    const story = attr('data-story-url');
    if (story) {
      const url = new URL(story.value, site);
      const route = url.pathname.replace(/\/?$/, '/');
      if (url.origin === site.origin && pagePaths.has(route)) story.value = languagePath(lang, route) + url.search + url.hash;
    }
    const target = node.tagName === 'iframe' ? attr('src') : attr('href');
    if (target && !attr('hreflang') && !target.value.startsWith('#')) {
      const url = new URL(target.value, new URL(path,site));
      const dest = url.pathname === '/results/index.html' ? '/results/' : url.pathname.replace(/\/?$/, '/');
      if (url.origin === site.origin && pagePaths.has(dest)) {
        const local = languagePath(lang,dest) + url.search + url.hash;
        target.value = node.tagName === 'link' ? new URL(local,site).href : local;
      }
    }
    if (attr('property')?.value === 'og:url') {
      const url = new URL(attr('content').value);
      attr('content').value = new URL(languagePath(lang,url.pathname),site).href;
    }
    if (attr('data-language-code')) node.childNodes[0].value = {en: 'EN', ko: 'KO', zh: '中文'}[lang];
    if (attr('data-language-link')) {
      if (attr('data-language-link').value === lang) attrs.push({name:'aria-current',value:'page'});
      else node.attrs = attrs.filter((a:{name:string})=>a.name!=='aria-current');
    }
    for (const child of node.childNodes ?? []) visit(child);
  }
  visit(document);
  return serialize(document);
}
