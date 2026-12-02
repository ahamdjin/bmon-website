// Start the built site first. Use PLAYWRIGHT_MODULE to select an existing installation.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const origin = process.env.BMON_PREVIEW || 'http://127.0.0.1:8767';
const captures = process.env.BMON_SCREENSHOTS;
const routes = [...fs.readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)]
  .map(match => new URL(match[1]).pathname)
  .filter(route => route.startsWith('/industries/') || route === '/chiropractor-marketing/');
const endpoint = 'https://backend.leadconnectorhq.com/external-tracking/events';

async function capture(page, name, width) {
  if (!captures) return;
  fs.mkdirSync(captures, { recursive: true });
  await page.screenshot({ path: path.join(captures, name + '-' + width + '.jpg') });
}

async function check(browser, width) {
  const page = await browser.newPage({ viewport: {width, height: width === 390 ? 844 : 900}, reducedMotion:'reduce' });
  let responseStatus = 503;
  let payload;
  await page.route(endpoint, route => {
    payload = route.request().postDataJSON();
    return route.fulfill({ status: responseStatus, body: '{}' });
  });
  for (const route of routes) {
    await page.goto(origin + route, { waitUntil:'domcontentloaded' });
    if (await page.locator('.workflow-radio').count()) {
      await page.locator('.workflow-radio').first().focus();
      await page.keyboard.press('ArrowRight');
      assert.ok(await page.locator('.workflow-radio').nth(1).isChecked());
      await page.keyboard.press('ArrowLeft');
    } else if (route === '/industries/earthwork/') {
      await page.getByRole('heading',{name:'North yard grading'}).waitFor();
    }
    const category = (await page.locator('.trade-category').innerText()).replace(/^BMON for /i,'');
    const restaurant = route === '/industries/restaurant/';
    if (restaurant) {
      await page.getByRole('link',{name:'Reserve a table'}).focus();
      await page.keyboard.press('Enter');
      assert.equal(new URL(page.url()).hash,'#dinner-journey');
      assert.equal(await page.locator('.journey-pages li').count(),3);
      const question=page.getByText('What if the dining room is already full?',{exact:true});
      await question.focus();
      await page.keyboard.press('Enter');
      assert.ok(await question.evaluate(el=>el.parentElement.open));
      await capture(page, 'restaurant', width);
    }
    await page.getByRole('link',{name:'Get my free website audit'}).click();
    assert.equal(new URL(page.url()).pathname, route);
    assert.equal(new URL(page.url()).hash, '#website-audit');
    const form = page.locator('#website-audit form');
    assert.ok(category.toLowerCase().includes((await form.getAttribute('data-audit-industry')).toLowerCase()));
    if (restaurant) {
      await capture(page,'restaurant-audit',width);
      const button = form.getByRole('button');
      await button.click();
      assert.equal(payload, undefined);
      await form.getByLabel('Name',{exact:true}).fill('Local Test');
      await form.getByLabel('Email address').fill('local@example.test');
      await form.getByLabel('Website').fill('example.test');
      await button.click();
      await form.getByText(/couldn’t send/).waitFor();
      responseStatus = 200;
      await button.click();
      await form.getByText(/Audit request received/).waitFor();
      assert.equal(payload.formData.calendar_notes,'Free website audit request — Restaurants');
      assert.equal(payload.formData.website,'example.test');
    }
  }
  await page.goto(origin+'/contact/',{waitUntil:'domcontentloaded'});
  await capture(page,'contact',width);
  const book = page.getByRole('link',{name:/Book a 30-minute call/});
  assert.ok((await book.boundingBox()).y < page.viewportSize().height);
  await page.getByRole('link',{name:/Send a message/}).focus();
  await page.keyboard.press('Enter');
  assert.equal(new URL(page.url()).hash,'#send-message');
  await book.click();
  assert.equal(new URL(page.url()).pathname,'/booking/');
  await page.locator('iframe[title="Choose a time"]').waitFor();
  console.log(width + 'px: '+routes.length+' industry journeys, keyboard controls, audit validation/error/retry, Contact and Booking passed.');
  await page.close();
}

(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try {for(const width of [390,1440]) await check(browser,width);}
  finally {await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
