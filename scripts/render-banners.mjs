// Composes the Pick & Wear and Deen e Safar showcase banners from the captured live-site screenshots.
// Run `node scripts/capture-sources.mjs` first to refresh assets/sources.
import {chromium} from 'playwright';
import sharp from 'sharp';
import {readFile, mkdir} from 'node:fs/promises';
import {browserOptions} from './browser-options.mjs';

const uri = async (file, type = 'image/png') => 'data:' + type + ';base64,' + (await readFile(file)).toString('base64');
const shot = name => uri('assets/sources/' + name + '.png');
const sans = await uri('fonts/manrope.woff2', 'font/woff2');
const serif = await uri('fonts/serif.woff2', 'font/woff2');

const base = `
@font-face{font-family:Sans;src:url(${sans});font-weight:200 800}
@font-face{font-family:Serif;src:url(${serif})}
*{box-sizing:border-box;margin:0}
body{font-family:Sans,sans-serif}
.scene{width:1600px;overflow:hidden;position:relative}
.wide{height:1100px}.detail{height:1100px}
.label{position:absolute;font-size:12px;letter-spacing:.28em;font-weight:600;text-transform:uppercase}
.browser{position:absolute;border-radius:14px;overflow:hidden;background:#fff}
.browser .bar{height:34px;display:flex;align-items:center;gap:7px;padding:0 16px;font-size:11px}
.browser .bar i{width:9px;height:9px;border-radius:50%;background:currentColor;opacity:.28}
.browser .bar span{margin-left:14px;opacity:.6;letter-spacing:.02em}
.browser img,.phone img{display:block;width:100%}
.phone{position:absolute;border-radius:38px;padding:9px;background:#0d0d10;box-shadow:0 40px 70px #0007,inset 0 0 0 1.5px #ffffff26}
.phone img{border-radius:30px}
.phone:before{content:'';position:absolute;top:17px;left:50%;width:74px;height:20px;margin-left:-37px;border-radius:12px;background:#0d0d10;z-index:1}
.copy{position:absolute}
.copy .kicker{font-size:12px;letter-spacing:.28em;font-weight:700;text-transform:uppercase}
.copy h1{font-weight:400;line-height:.98;letter-spacing:-.03em;margin:26px 0 28px}
.copy p{font-size:19px;line-height:1.6;max-width:390px}
.chips{position:absolute;display:flex;gap:14px}
.chips div{width:92px}
.chips i{display:block;height:92px;border-radius:14px;box-shadow:inset 0 0 0 1px #0000001a}
.chips span{display:block;margin-top:12px;font-size:11px;letter-spacing:.16em;font-weight:700;text-transform:uppercase}
.stack{position:absolute;font-size:12px;letter-spacing:.2em;font-weight:600;text-transform:uppercase}
.ghost{position:absolute;font-family:Serif;line-height:.8;white-space:nowrap;pointer-events:none}

/* Pick & Wear */
.pw.wide{background:radial-gradient(ellipse at 76% 30%,#7a1638 0%,#450a1f 45%,#1d040d 100%);color:#f6ead9}
.pw .ghost{font-size:560px;left:-40px;bottom:-110px;color:#ffffff09}
.pw.wide .label{color:#d9b676}
.pw.wide .kicker{color:#d9b676}
.pw.wide h1{font-family:Serif;font-size:118px}
.pw.wide h1 em{font-style:normal;color:#d9b676}
.pw.wide .copy p{color:#f6ead9bf}
.pw .browser .bar{background:#f4ede3;color:#4a1024}
.pw.wide .browser{box-shadow:0 60px 90px #0009,0 0 0 1px #ffffff2e}
.pw.wide .stack{color:#f6ead999}
.pw.detail{background:linear-gradient(160deg,#f7f1e7,#eadfce);color:#3a0d1c}
.pw.detail .ghost{color:#5a102a0d;font-size:420px;left:auto;right:-30px;bottom:-70px}
.pw.detail .browser{box-shadow:0 45px 80px #3a0d1c38,0 0 0 1px #3a0d1c1c}
.pw.detail h1{font-family:Serif;font-size:74px}
.pw.detail h1 em{font-style:normal;color:#a67a2e}

/* Deen e Safar */
.ds.wide{background:radial-gradient(ellipse at 72% 28%,#253a6b 0%,#131f3d 48%,#090f20 100%);color:#f7f1e6}
.ds .arch{position:absolute;fill:none;stroke:#f2c79a;stroke-width:1.2}
.ds.wide .label,.ds.wide .kicker{color:#f2b98a}
.ds.wide h1{font-size:112px;font-weight:700;letter-spacing:-.06em}
.ds.wide h1 em{font-style:normal;color:#f2b98a}
.ds.wide .copy p{color:#f7f1e6b8}
.ds .browser .bar{background:#fbf8f1;color:#16213f}
.ds.wide .browser{box-shadow:0 60px 90px #000a,0 0 0 1px #ffffff2e}
.ds.wide .stack{color:#f7f1e699}
.ds.detail{background:linear-gradient(165deg,#fbf8f1,#efe6d6);color:#16213f}
.ds.detail .browser{box-shadow:0 45px 80px #16213f33,0 0 0 1px #16213f1c}
.ds.detail h1{font-size:70px;font-weight:700;letter-spacing:-.06em}
.ds.detail h1 em{font-style:normal;color:#c9793f}
`;

const bar = url => `<div class="bar"><i></i><i></i><i></i><span>${url}</span></div>`;
const chips = (items, style) => `<div class="chips" style="${style}">${items.map(([hex, name]) => `<div><i style="background:${hex}"></i><span>${name}</span></div>`).join('')}</div>`;
const arch = (style, opacity) => `<svg class="arch" style="${style};opacity:${opacity}" viewBox="0 0 400 620"><path d="M10 620V250C10 110 110 60 200 8c90 52 190 102 190 242v370"/><path d="M48 620V262C48 150 128 104 200 60c72 44 152 90 152 202v358"/></svg>`;

const pw = {
  hero: await shot('pick-and-wear-0'), categories: await shot('pick-and-wear-1'), products: await shot('pick-and-wear-3'),
  phone: await shot('pick-and-wear-m-0'), phone2: await shot('pick-and-wear-m-1'),
};
const ds = {
  hero: await shot('deen-e-safar-0'), quran: await shot('deen-e-safar-1'), tools: await shot('deen-e-safar-3'), assistant: await shot('deen-e-safar-4'),
  phone: await shot('deen-e-safar-m-0'), phone2: await shot('deen-e-safar-m-1'),
};
const pwChips = [['#5c0f2b', 'Burgundy'], ['#c9a35c', 'Gold'], ['#f4ede3', 'Cream'], ['#17090d', 'Ink']];
const dsChips = [['#16213f', 'Night'], ['#f2b98a', 'Dawn'], ['#fbf8f1', 'Paper'], ['#2f7d6d', 'Teal']];

const scenes = {
  'pick-and-wear-wide': `<div class="scene wide pw">
    <div class="ghost">P&amp;W</div>
    <div class="label" style="left:80px;top:64px">Pick &amp; Wear — Lifestyle storefront</div>
    <div class="label" style="right:80px;top:64px">E-commerce interface</div>
    <div class="copy" style="left:80px;top:215px"><span class="kicker">UI showcase</span><h1>Pick <em>&amp;</em><br>Wear</h1><p>Category browsing, product search, a cart and a wishlist in one storefront.</p></div>
    <div class="browser" style="left:560px;top:185px;width:940px;transform:perspective(2200px) rotateY(-9deg) rotateZ(1.5deg)">${bar('pick-and-wear.vercel.app')}<img src="${pw.hero}"></div>
    <div class="browser" style="left:300px;top:650px;width:560px;transform:rotate(-4deg)">${bar('Featured products')}<img src="${pw.products}"></div>
    <div class="phone" style="right:84px;top:455px;width:236px;transform:rotate(5deg)"><img src="${pw.phone}"></div>
    <div class="stack" style="left:80px;bottom:60px">HTML5 · CSS3 · JavaScript</div>
  </div>`,
  'pick-and-wear-detail': `<div class="scene detail pw">
    <div class="ghost">P&amp;W</div>
    <div class="label" style="left:80px;top:64px">Pick &amp; Wear — Interface study</div>
    <div class="label" style="right:80px;top:64px">Desktop &amp; mobile</div>
    <div class="browser" style="left:80px;top:140px;width:820px">${bar('Shop by category')}<img src="${pw.categories}"></div>
    <div class="browser" style="left:500px;top:560px;width:680px">${bar('Featured products')}<img src="${pw.products}"></div>
    <div class="phone" style="right:330px;top:150px;width:240px"><img src="${pw.phone}"></div>
    <div class="phone" style="right:70px;top:330px;width:240px"><img src="${pw.phone2}"></div>
    <div class="copy" style="left:80px;top:730px"><h1 style="margin:0">Pick <em>&amp;</em><br>Wear</h1></div>
    ${chips(pwChips, 'left:80px;top:920px')}
  </div>`,
  'deen-e-safar-wide': `<div class="scene wide ds">
    ${arch('right:-60px;top:-40px;width:760px', 0.12)}${arch('left:-120px;bottom:-260px;width:520px', 0.08)}
    <div class="label" style="left:80px;top:64px">Deen e Safar — A beautiful journey</div>
    <div class="label" style="right:80px;top:64px">Faith · Knowledge · Journey</div>
    <div class="copy" style="left:80px;top:215px"><span class="kicker">UI showcase</span><h1>Deen <em>e</em><br>Safar</h1><p>Quran explorer, prayer times, duas and learning paths in one calm space.</p></div>
    <div class="browser" style="left:560px;top:185px;width:940px;transform:perspective(2200px) rotateY(-9deg) rotateZ(1.5deg)">${bar('deen-e-safar.vercel.app')}<img src="${ds.hero}"></div>
    <div class="browser" style="left:300px;top:650px;width:560px;transform:rotate(-4deg)">${bar('The Noble Quran')}<img src="${ds.quran}"></div>
    <div class="phone" style="right:84px;top:455px;width:236px;transform:rotate(5deg)"><img src="${ds.phone}"></div>
    <div class="stack" style="left:80px;bottom:60px">Next.js · React · Three.js</div>
  </div>`,
  'deen-e-safar-detail': `<div class="scene detail ds">
    ${arch('right:-80px;bottom:-200px;width:620px;stroke:#16213f', 0.1)}
    <div class="label" style="left:80px;top:64px">Deen e Safar — Interface study</div>
    <div class="label" style="right:80px;top:64px">Desktop &amp; mobile</div>
    <div class="browser" style="left:80px;top:140px;width:820px">${bar('Explore the words of guidance')}<img src="${ds.quran}"></div>
    <div class="browser" style="left:500px;top:560px;width:680px">${bar('Tools for a thoughtful journey')}<img src="${ds.tools}"></div>
    <div class="phone" style="right:330px;top:150px;width:240px"><img src="${ds.phone}"></div>
    <div class="phone" style="right:70px;top:330px;width:240px"><img src="${ds.phone2}"></div>
    <div class="copy" style="left:80px;top:730px"><h1 style="margin:0">Deen <em>e</em><br>Safar</h1></div>
    ${chips(dsChips, 'left:80px;top:920px')}
  </div>`,
};

await mkdir('public/mockups', {recursive: true});
const browser = await chromium.launch(browserOptions);
const page = await browser.newPage({viewport: {width: 1600, height: 1100}, deviceScaleFactor: 1});
for (const [name, html] of Object.entries(scenes)) {
  await page.setContent('<style>' + base + '</style>' + html, {waitUntil: 'load'});
  await page.evaluate(() => document.fonts.ready);
  const png = await page.locator('.scene').screenshot();
  await sharp(png).webp({quality: 84}).toFile('public/mockups/' + name + '.webp');
  await sharp(png).resize({width: 800}).webp({quality: 80}).toFile('public/mockups/' + name + '-800.webp');
  console.log('rendered', name);
}
await browser.close();
