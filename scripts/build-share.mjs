// 링크를 공유할 때 뜨는 그림(1200x630)을 public/share/ 에 굽는다. npm run share
// 이력서는 경력을, 홈과 소개는 https://sungd.uk 홈의 로그에서 최근 넉 달(책, 코드, 도구)을 옮겨 그린다
// 회사나 기간이 바뀌면 아래 WORK 를 고치고 다시 굽고, Front.astro 의 ?v= 를 올린다
import { mkdirSync, readFileSync } from 'node:fs';
import { chromium } from 'playwright';

const logo = (n) => `<img src="data:image/png;base64,${readFileSync(`public/orgs/${n}.png`, 'base64')}">`;
const WORK = {
  ko: [['<u></u>', 'OncoVisio', '2026 - 현재'], [logo('vuno'), '뷰노', '2022 - 2026'], [logo('korea'), '고려대 석사', '2020 - 2022']],
  en: [['<u></u>', 'OncoVisio', '2026 - Present'], [logo('vuno'), 'VUNO', '2022 - 2026'], [logo('korea'), 'Korea Univ. M.E.', '2020 - 2022']],
};
const NAME = { ko: '조성덕', en: 'Sungduk Cho' };
const LINE = {
  ko: '의료영상 AI를 제품으로 만들고,<br>일하면서 쓰는 도구를 직접 만듭니다.',
  en: 'I build medical imaging AI into products,<br>and build the tools I use at work.',
};
const PAGES = {
  home: ['whoami', { ko: '', en: '/en' }],
  about: ['cat <b>about</b>', { ko: '/about', en: '/en/about' }],
  cv: ['cat <b>cv</b>', { ko: '/cv', en: '/cv/en' }],
};

// 홈의 로그에서 최근 넉 달의 칸과 그림을 자리와 색까지 읽는다
function read() {
  const top = document.querySelector('.hs-pc').getBoundingClientRect().top + 13;
  const months = [...document.querySelectorAll('.hs-pc .hs-mo')].slice(-4), left = months[0].getBoundingClientRect().left;
  const items = months.flatMap((m) => [...m.querySelectorAll('*')].flatMap((e) => {
    const r = e.getBoundingClientRect(), text = e.textContent.trim(), color = getComputedStyle(e).backgroundColor;
    if (!r.width) return [];
    const at = { x: r.left - left, y: r.top - top, w: r.width, h: r.height };
    if (e.tagName === 'IMG') return [{ ...at, img: e.src }];
    if (e.children.length) return [];
    if (text) return [{ ...at, text, month: e.className === 'hs-m' }];
    return color === 'rgba(0, 0, 0, 0)' ? [] : [{ ...at, color: e.className === 'k0' ? '#E3E8EF' : color }];
  }));
  return { items, icons: [...document.querySelectorAll('.hs-nm svg')].map((s) => s.outerHTML) };
}
const K = 2.42;
const graph = ({ items, icons }) => `<div class="g">${items.map((o) => {
  const at = `left:${o.x * K}px;top:${o.y * K}px;width:${o.w * K}px;height:${o.h * K}px;`;
  if (o.img) return `<span class="im" style="${at}"><img src="${o.img}"></span>`;
  if (o.text) return `<span class="${o.month ? 'mo' : 'em'}" style="${at}">${o.text}</span>`;
  return `<span style="${at}background:${o.color};border-radius:${1.8 * K}px"></span>`;
}).join('')}${[5, 51, 117].map((y, i) => `<span class="ic" style="top:${y * K}px">${icons[i]}</span>`).join('')}</div>`;

const html = (lang, name, [cmd, path], log) => `<!doctype html><html lang="${lang}"><meta charset="utf-8">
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
/* 홈과 소개 */
.log { background: #fff; }
.log::before { display: none; }
.log .l { left: 68px; top: 68px; }
.log h1 { margin-top: 34px; font-size: 88px; line-height: 100px; }
.log .url { left: 68px; bottom: 64px; }
.ln { margin-top: 20px; font-size: 30px; line-height: 44px; color: #454545; white-space: nowrap; }
html[lang=en] .ln { font-size: 26px; }
.g { position: absolute; left: 690px; top: 66px; }
.g span { position: absolute; }
.g .im { border-radius: 7px; overflow: hidden; background: #fff; }
.g .im img { display: block; width: 100%; height: 100%; object-fit: cover; }
.g .mo, .g .em { display: grid; place-items: center; white-space: nowrap; }
.g .mo { font: 27px var(--mono); color: var(--t3); }
.g .em { font: 25px/1 "Segoe UI Emoji", "Apple Color Emoji"; }
.g .ic { left: -49px; width: 31px; height: 31px; }
.g .ic svg { display: block; width: 100%; height: 100%; fill: currentColor; }
</style><body class="${name === 'cv' ? '' : 'log'}">
<div class="l"><p class="cmd"><i>$</i> ${cmd}</p><h1>AI Engineer</h1><p class="nm">${NAME[lang]}</p>${name === 'cv' ? '' : `<p class="ln">${LINE[lang]}</p>`}</div>
<p class="url"><i>~/</i>sungd.uk${path[lang]}</p>
${name === 'cv' ? `<div class="r">${WORK[lang].map(([l, n, y]) => `<div><span class="lg">${l}</span><p><b>${n}</b><span>${y}</span></p></div>`).join('')}</div>` : graph(log)}`;

mkdirSync('public/share', { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.emulateMedia({ reducedMotion: 'reduce' });
await page.route(/googletagmanager|google-analytics/, (r) => r.abort());
await page.goto('https://sungd.uk/', { waitUntil: 'networkidle' });
await page.setViewportSize({ width: 1000, height: 900 });
await page.waitForTimeout(1500);
const log = await page.evaluate(read);
await page.setViewportSize({ width: 1200, height: 630 });
for (const lang of ['ko', 'en']) for (const [name, p] of Object.entries(PAGES)) {
  await page.setContent(html(lang, name, p, log), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `public/share/${name}-${lang}.png` });
}
await browser.close();
