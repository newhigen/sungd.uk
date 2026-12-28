// 링크를 공유할 때 뜨는 그림(1200x630)을 public/share/ 에 굽는다. npm run share
// 회사나 기간이 바뀌면 아래 WORK 를 고치고 다시 굽고, Front.astro 의 ?v= 를 올린다
import { mkdirSync, readFileSync } from 'node:fs';
import { chromium } from 'playwright';

const logo = (n) => `<img src="data:image/png;base64,${readFileSync(`public/orgs/${n}.png`, 'base64')}">`;
const WORK = {
  ko: [['<u></u>', 'OncoVisio', '2026 - 현재'], [logo('vuno'), '뷰노', '2022 - 2026'], [logo('korea'), '고려대 석사', '2020 - 2022']],
  en: [['<u></u>', 'OncoVisio', '2026 - Present'], [logo('vuno'), 'VUNO', '2022 - 2026'], [logo('korea'), 'Korea Univ. M.E.', '2020 - 2022']],
};
const NAME = { ko: '조성덕', en: 'Sungduk Cho' };
const PAGES = {
  home: ['whoami', { ko: '', en: '/en' }],
  about: ['cat <b>about</b>', { ko: '/about', en: '/en/about' }],
  cv: ['cat <b>cv</b>', { ko: '/cv', en: '/cv/en' }],
};

const html = (lang, [cmd, path]) => `<!doctype html><html lang="${lang}"><meta charset="utf-8">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@500;600&family=Plus+Jakarta+Sans:wght@600;700&display=block">
<style>
:root { --t1: #171717; --t3: #636363; --ac: #2860EA; --bg: #F0F3F7; --sans: "Plus Jakarta Sans", Pretendard, sans-serif; --mono: "Geist Mono", Pretendard, monospace; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { position: relative; width: 1200px; height: 630px; overflow: hidden; background: var(--bg); color: var(--t1); font-family: var(--sans); }
body::before { content: ""; position: absolute; inset: 44px; background: #fff; border-radius: 44px; }
i { font-style: normal; color: var(--ac); }
.l { position: absolute; left: 112px; top: 112px; }
.cmd { font: 500 34px/44px var(--mono); color: var(--t3); }
.cmd b { font-weight: 600; color: var(--t1); }
h1 { margin: 30px 0 0 -4px; font-size: 92px; line-height: 104px; font-weight: 700; letter-spacing: -.04em; white-space: nowrap; }
.nm { margin-top: 4px; font-size: 44px; line-height: 56px; font-weight: 600; }
.url { position: absolute; left: 112px; bottom: 104px; font: 500 32px/40px var(--mono); }
.r { position: absolute; right: 84px; top: 118px; width: 410px; display: grid; gap: 64px; }
.r div { position: relative; display: grid; grid-template-columns: 76px 1fr; column-gap: 22px; align-items: center; }
.r div:not(:last-child)::after { content: ""; position: absolute; left: 36px; top: 96px; width: 4px; height: 34px; background: #E5E9F0; }
.lg { width: 76px; height: 76px; border-radius: 20px; background: var(--bg); display: grid; place-items: center; }
.lg img { display: block; width: 44px; height: 44px; object-fit: contain; }
.lg u { width: 22px; height: 22px; border-radius: 50%; background: var(--ac); }
.r b { display: block; font-size: 40px; line-height: 48px; font-weight: 700; white-space: nowrap; }
.r p span { display: block; font: 500 28px/34px var(--mono); color: var(--t3); }
html[lang=en] .r b { font-size: 36px; }
</style>
<div class="l"><p class="cmd"><i>$</i> ${cmd}</p><h1>AI Engineer</h1><p class="nm">${NAME[lang]}</p></div>
<p class="url"><i>~/</i>sungd.uk${path[lang]}</p>
<div class="r">${WORK[lang].map(([l, n, y]) => `<div><span class="lg">${l}</span><p><b>${n}</b><span>${y}</span></p></div>`).join('')}</div>`;

mkdirSync('public/share', { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const lang of ['ko', 'en']) for (const [name, p] of Object.entries(PAGES)) {
  await page.setContent(html(lang, p), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `public/share/${name}-${lang}.png` });
}
await browser.close();
