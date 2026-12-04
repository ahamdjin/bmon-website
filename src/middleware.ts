import {defineMiddleware} from 'astro:middleware';
import {pagePaths, messagesFor} from './lib/i18n/catalog';
import {renderLanguage} from './lib/i18n/render';

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  const path = context.url.pathname;
  if (!pagePaths.has(path) || !response.headers.get('content-type')?.includes('text/html') ||
      context.locals.renderingTranslation) return response;
  const copy = await messagesFor('en',path);
  // The English template supplies the original wording. Editors can override it in MDX.
  if (!Object.entries(copy).some(([source,text])=>source !== text)) return response;
  return new Response(await renderLanguage(await response.text(),'en',path,context.site!),response);
});
