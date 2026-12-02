// Browser smoke test for the portfolio. Start the site first (npm run build && npm run start), then: npm run test:browser
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {browserOptions} from './browser-options.mjs';

const base = process.env.TEST_URL || 'http://127.0.0.1:5175';
const routes = ['/', '/work', '/about', '/contact', '/work/deen-e-safar', '/work/cineverse', '/work/freelancerflow', '/work/pick-and-wear'];
const viewports = [[320, 640], [360, 800], [375, 667], [390, 844], [414, 896], [430, 932], [768, 1024], [1024, 768], [1280, 800], [1440, 900], [1920, 1080], [844, 390]];
const errors = [];
const watch = page => {
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
};
const settle = (page, ms = 900) => page.waitForTimeout(ms);
// The fade-through has finished once the page is no longer marked as leaving and is fully opaque again.
const arrived = page => page.waitForFunction(() => !document.documentElement.classList.contains('is-leaving') && getComputedStyle(document.querySelector('main')).opacity === '1');

await mkdir('artifacts', {recursive: true});
const browser = await chromium.launch(browserOptions);
try {
  // 1. Responsive layout: no horizontal overflow on any route at any representative size.
  for (const [width, height] of process.env.QUICK ? [] : viewports) {
    const context = await browser.newContext({viewport: {width, height}, hasTouch: width < 800, isMobile: width < 800});
    const page = await context.newPage();
    watch(page);
    for (const route of routes) {
      await page.goto(base + route);
      await settle(page, route === '/' ? 2400 : 700);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      assert(overflow <= 0, `horizontal overflow ${overflow}px on ${route} at ${width}x${height}`);
      if (route === '/') await page.screenshot({path: `artifacts/home-${width}x${height}.png`});
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      await settle(page, 250);
      assert(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth) <= 0, `overflow after scroll on ${route} at ${width}`);
    }
    await context.close();
  }

  // 2. Content and SEO integrity on every route.
  const desktop = await browser.newContext({viewport: {width: 1440, height: 900}});
  const page = await desktop.newPage();
  watch(page);
  for (const route of routes) {
    const response = await page.goto(base + route);
    assert.equal(response.status(), 200, route);
    await settle(page, 600);
    assert.equal(await page.locator('h1').count(), 1, 'one h1 on ' + route);
    for (const raw of await page.locator('script[type="application/ld+json"]').allTextContents()) JSON.parse(raw);
    for (const img of await page.locator('img[src]').all()) {
      assert((await img.getAttribute('alt')) !== null, 'alt missing on ' + route);
      await img.evaluate(el => { el.loading = 'eager'; return el.decode(); });
    }
  }
  assert.equal(await page.goto(base + '/work/cineverse').then(() => page.locator('h1').innerText()).then(text => text.replace(/\s/g, '')), 'CineVerse.');
  assert.equal((await page.request.get(base + '/work/not-a-project')).status(), 404);
  for (const retired of ['my-blog-app', 'notes-app']) { await page.goto(base + '/work/' + retired); assert.equal(new URL(page.url()).pathname, '/work', retired + ' redirects'); }

  // 3. Route transitions, history and direct loads.
  await page.goto(base);
  await settle(page, 1200);
  await page.getByRole('navigation', {name: 'Main navigation'}).getByRole('link', {name: 'Projects', exact: true}).click();
  await page.waitForURL('**/work');
  await arrived(page);
  assert.equal(await page.locator('.nav-link[data-active=true]').innerText(), 'Projects');
  await page.goBack();
  await page.waitForURL(base + '/');
  assert(await page.locator('.portrait-hero').isVisible());
  await page.goForward();
  await page.waitForURL('**/work');
  await page.reload();
  assert(await page.locator('.projects-title').isVisible());

  // 4. Projects page filters, URL state and case-study navigation.
  await page.getByRole('tab', {name: 'Web Development'}).click();
  await page.waitForFunction(() => document.querySelectorAll('#gallery-panel .masonry-web').length === 4 && !document.querySelector('#gallery-panel .masonry-art'));
  assert(page.url().includes('category=web-development'));
  await settle(page, 700);
  await page.screenshot({path: 'artifacts/work-web.png'});
  await page.locator('.masonry-web').first().click();
  await page.waitForURL('**/work/deen-e-safar');
  await arrived(page);
  assert.equal(await page.getByRole('link', {name: /Visit live project/}).getAttribute('href'), 'https://deen-e-safar.vercel.app/');
  await page.getByRole('navigation', {name: 'Next project'}).getByRole('link').click();
  await page.waitForURL('**/work/cineverse');
  await arrived(page);
  await page.goBack();
  await page.goBack();
  await page.waitForURL('**/work?category=web-development');
  await page.waitForFunction(() => document.querySelector('[role=tab][aria-selected=true]')?.textContent === 'Web Development');

  // 5. Homepage interactions: services, scattered archive, artwork viewer, project filter, contact links.
  await page.goto(base);
  await settle(page, 1200);
  const toggle = page.locator('.service-toggle').first();
  await toggle.scrollIntoViewIfNeeded();
  await toggle.click();
  assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
  assert.equal(await page.locator('.archive-ghost').evaluate(el => getComputedStyle(el).position), 'sticky');
  const art = page.locator('.archive-art').first();
  await art.focus();
  await art.press('Enter');
  const dialog = page.locator('dialog.portfolio-dialog');
  await dialog.waitFor({state: 'visible'});
  const firstTitle = await dialog.locator('.dialog-bar span').innerText();
  await page.keyboard.press('ArrowRight');
  await page.waitForFunction(title => document.querySelector('.dialog-bar span')?.textContent !== title, firstTitle);
  await page.screenshot({path: 'artifacts/viewer.png'});
  await page.keyboard.press('Escape');
  assert.equal(await dialog.evaluate(el => el.open), false);
  assert(await art.evaluate(el => el === document.activeElement), 'focus returns to the artwork');
  await page.locator('#projects .project-tabs').scrollIntoViewIfNeeded();
  await page.getByRole('tab', {name: 'Graphic Design'}).click();
  const shownCards = () => page.evaluate(() => Array.from(document.querySelectorAll('#project-panel > *')).filter(el => el.getClientRects().length).map(el => el.tagName).join(''));
  await page.waitForFunction(() => !document.querySelector('#project-panel a')?.getClientRects().length);
  assert.equal(await shownCards(), 'BUTTON'.repeat(6));
  // Rapid switching must end with every card of the chosen category fully visible and in the flow.
  for (const name of ['All Projects', 'Web Development', 'Graphic Design', 'All Projects', 'Web Development']) { await page.getByRole('tab', {name}).click(); await page.waitForTimeout(90); }
  await settle(page, 1200);
  assert.equal(await shownCards(), 'A'.repeat(4));
  assert(await page.evaluate(() => Array.from(document.querySelectorAll('#project-panel > a')).every(el => getComputedStyle(el).opacity === '1' && getComputedStyle(el).position !== 'absolute' && el.getBoundingClientRect().width > 100)), 'filtered cards settle visible');
  const connect = page.locator('#connect');
  assert.equal(await connect.getByRole('link', {name: /Let’s Connect/}).getAttribute('href'), 'mailto:uzairprivv@gmail.com');
  assert((await connect.getByRole('link', {name: /WhatsApp/}).getAttribute('href')).startsWith('https://wa.me/'));
  assert((await connect.getByRole('link', {name: /LinkedIn/}).getAttribute('href')).includes('linkedin.com/in/'));
  await desktop.close();

  // 6. Mobile: menu behaviour and the archive in plain vertical flow.
  const mobile = await browser.newContext({viewport: {width: 390, height: 844}, hasTouch: true, isMobile: true});
  const phone = await mobile.newPage();
  watch(phone);
  await phone.goto(base);
  await settle(phone, 2400);
  const menuButton = phone.getByRole('button', {name: 'Open menu'});
  await menuButton.click();
  await settle(phone, 900);
  assert(await phone.evaluate(() => document.documentElement.classList.contains('menu-open')), 'scroll locked');
  await phone.screenshot({path: 'artifacts/mobile-menu.png'});
  await phone.keyboard.press('Escape');
  assert.equal(await phone.locator('.nav-toggle').getAttribute('aria-expanded'), 'false');
  assert(await phone.evaluate(() => document.activeElement?.classList.contains('nav-toggle')), 'focus returns to the toggle');
  await phone.locator('.nav-toggle').click();
  await phone.getByRole('dialog', {name: 'Menu'}).getByRole('link', {name: 'About Me'}).click();
  await phone.waitForURL('**/about');
  await arrived(phone);
  assert.equal(await phone.locator('.nav-toggle').getAttribute('aria-expanded'), 'false');
  assert(!(await phone.evaluate(() => document.documentElement.classList.contains('menu-open'))));
  await phone.goto(base);
  await settle(phone, 900);
  const lastArt = phone.locator('.archive-art').last();
  await lastArt.scrollIntoViewIfNeeded();
  await settle(phone, 400);
  assert(await lastArt.isVisible(), 'last artwork reachable');
  assert(await phone.evaluate(() => Array.from(document.querySelectorAll('.archive-art')).every(el => { const r = el.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth + 1; })), 'archive artwork stays inside the viewport');
  await phone.screenshot({path: 'artifacts/mobile-archive.png'});
  await mobile.close();

  // 7. Reduced motion: no intro, no scroll effects, content simply present.
  const calm = await browser.newContext({viewport: {width: 1440, height: 900}, reducedMotion: 'reduce'});
  const still = await calm.newPage();
  watch(still);
  await still.goto(base);
  await settle(still, 500);
  assert.equal(await still.evaluate(() => document.documentElement.className.includes('intro')), false);
  assert.equal(await still.locator('.site-intro').isVisible(), false);
  assert.equal(await still.locator('.archive-art').first().evaluate(el => getComputedStyle(el).transform), 'none');
  assert.equal(await still.locator('.flower').first().evaluate(el => getComputedStyle(el).animationName), 'none');
  assert.equal(await still.locator('.hero-word-inner').evaluate(el => getComputedStyle(el).transform), 'none');
  await still.getByRole('navigation', {name: 'Main navigation'}).getByRole('link', {name: 'About Me', exact: true}).click();
  await still.waitForURL('**/about');
  await calm.close();

  // 8. Without JavaScript the content is still there.
  const plain = await browser.newContext({javaScriptEnabled: false});
  const staticPage = await plain.newPage();
  await staticPage.goto(base);
  assert(await staticPage.getByRole('heading', {level: 1}).isVisible());
  assert(await staticPage.getByText('Deen e Safar', {exact: true}).count());
  assert.equal(await staticPage.locator('.site-intro').isVisible(), false);
  await plain.close();

  assert.deepEqual(errors, []);
  console.log(`PASS: ${viewports.length} viewports x ${routes.length} routes without overflow; content, redirects and 404; route transitions and history; filters; artwork viewer; mobile menu; archive; reduced motion; no-JS; no console errors.`);
} finally {
  await browser.close();
}
