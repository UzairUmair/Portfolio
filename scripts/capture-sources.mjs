// Captures the live-site screenshots that scripts/render-banners.mjs composes into project banners.
import {chromium} from 'playwright';
import {mkdir} from 'node:fs/promises';
import {browserOptions} from './browser-options.mjs';

const shots = [
  ['https://pick-and-wear.vercel.app/', 'pick-and-wear', 1440, 900, [0, 0.2, 0.42, 0.62], false],
  ['https://pick-and-wear.vercel.app/', 'pick-and-wear-m', 390, 844, [0, 0.3], true],
  ['https://deen-e-safar.vercel.app/', 'deen-e-safar', 1440, 900, [0, 0.43, 0.6, 0.72, 0.86], false],
  ['https://deen-e-safar.vercel.app/', 'deen-e-safar-m', 390, 844, [0, 0.5, 0.8], true],
];

await mkdir('assets/sources', {recursive: true});
const browser = await chromium.launch(browserOptions);
await Promise.all(shots.map(async ([url, name, width, height, fractions, mobile]) => {
  const context = await browser.newContext({viewport: {width, height}, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile});
  const page = await context.newPage();
  await page.goto(url, {waitUntil: 'networkidle', timeout: 60000}).catch(() => {});
  await page.waitForTimeout(3000);
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  for (const [index, fraction] of fractions.entries()) {
    await page.evaluate(y => window.scrollTo(0, y), Math.round((total - height) * fraction));
    await page.waitForTimeout(1800);
    await page.screenshot({path: 'assets/sources/' + name + '-' + index + '.png'});
  }
  await context.close();
}));
await browser.close();
console.log('captured');
