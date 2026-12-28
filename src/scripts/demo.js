// 앱 데모(/demo)의 가상 기기. 폰, 태블릿, 시계, 노트북을 그리고 앱 화면(public/demo/apps/)을 <iframe> 으로 담는다.
// 앱과 postMessage 로 주고받는 약속은 docs/demo.md. 앱 목록은 src/data/demo.ts, 모양은 src/styles/demo.css.
import { APPS, DESK, INSIDE } from '../data/demo.ts';

const N = APPS,
  PC = DESK,
  I = JSON.parse(document.getElementById('dm-icons').textContent);
const IC = {
  'bell-slash-bold':
    '<path fill="currentColor" d="m216.88 207.93l-160-176a12 12 0 1 0-17.76 16.14l14.8 16.29A83.6 83.6 0 0 0 44 104c0 25.58-4.59 47-13.27 61.93a20.08 20.08 0 0 0-.05 20.07A19.75 19.75 0 0 0 48 196h36.19a44 44 0 0 0 87.62 0h1.79l25.52 28.07a12 12 0 0 0 17.76-16.14M68 104a59.8 59.8 0 0 1 3.52-20.29L151.78 172h-97.1C63.52 154 68 131.14 68 104m60 108a20 20 0 0 1-19.6-16h39.2a20 20 0 0 1-19.6 16M88.89 42.35a12 12 0 0 1 6.37-15.73A84 84 0 0 1 212 104c0 18.68 2.38 34.93 7.07 48.28a12 12 0 1 1-22.64 8C190.83 144.32 188 125.4 188 104a60 60 0 0 0-83.38-55.28a12 12 0 0 1-15.73-6.37"/>',
  'bluetooth-bold':
    '<path fill="currentColor" d="M199.2 166.4L148 128l51.2-38.4a12 12 0 0 0 0-19.2l-64-48A12 12 0 0 0 116 32v72L71.2 70.4a12 12 0 0 0-14.4 19.2L108 128l-51.2 38.4a12 12 0 1 0 14.4 19.2L116 152v72a12 12 0 0 0 19.2 9.6l64-48a12 12 0 0 0 0-19.2M140 56l32 24l-32 24Zm0 144v-48l32 24Z"/>',
  'wifi-high-fill':
    '<path fill="currentColor" d="m244.35 92.8l-104 125.43A15.93 15.93 0 0 1 128 224a15.93 15.93 0 0 1-12.31-5.77L11.65 92.8a15.65 15.65 0 0 1-3.54-11.89a15.93 15.93 0 0 1 6.17-10.81A186.67 186.67 0 0 1 128 32a186.67 186.67 0 0 1 113.72 38.1a15.93 15.93 0 0 1 6.17 10.81a15.65 15.65 0 0 1-3.54 11.89"/>',
  'cell-signal-full-fill':
    '<path fill="currentColor" d="M208 40v160a16 16 0 0 1-16 16H32a16 16 0 0 1-11.3-27.32l160-160A16 16 0 0 1 208 40"/>',
  'wifi-high-bold':
    '<path fill="currentColor" d="M144 204a16 16 0 1 1-16-16a16 16 0 0 1 16 16m95.61-120.09a176 176 0 0 0-223.22 0a12 12 0 1 0 15.23 18.55a152 152 0 0 1 192.76 0a12 12 0 1 0 15.23-18.55m-32.16 35.73a128 128 0 0 0-158.9 0a12 12 0 0 0 14.9 18.81a104 104 0 0 1 129.1 0a12 12 0 0 0 14.9-18.81m-32.38 35.66a80.05 80.05 0 0 0-94.14 0a12 12 0 0 0 14.14 19.4a56 56 0 0 1 65.86 0a12 12 0 1 0 14.14-19.4"/>',
  'flashlight-bold':
    '<path fill="currentColor" d="M184 12H72a20 20 0 0 0-20 20v45.33a20.12 20.12 0 0 0 4 12L76 116v108a20 20 0 0 0 20 20h64a20 20 0 0 0 20-20V116l20-26.67a20.12 20.12 0 0 0 4-12V32a20 20 0 0 0-20-20m-4 24v16H76V36Zm-20 66.67a20.12 20.12 0 0 0-4 12V220h-56V114.67a20.12 20.12 0 0 0-4-12L76 76h104ZM140 120v32a12 12 0 0 1-24 0v-32a12 12 0 0 1 24 0"/>',
  'book-open-bold':
    '<path fill="currentColor" d="M232 44h-72a43.86 43.86 0 0 0-32 13.85A43.86 43.86 0 0 0 96 44H24a12 12 0 0 0-12 12v144a12 12 0 0 0 12 12h72a20 20 0 0 1 20 20a12 12 0 0 0 24 0a20 20 0 0 1 20-20h72a12 12 0 0 0 12-12V56a12 12 0 0 0-12-12M96 188H36V68h60a20 20 0 0 1 20 20v104.81A43.8 43.8 0 0 0 96 188m124 0h-60a43.7 43.7 0 0 0-20 4.83V88a20 20 0 0 1 20-20h60Z"/>',
  'headphones-bold':
    '<path fill="currentColor" d="M204.73 51.85A108.07 108.07 0 0 0 20 128v56a28 28 0 0 0 28 28h16a28 28 0 0 0 28-28v-40a28 28 0 0 0-28-28H44.84A84.05 84.05 0 0 1 128 44h.64a83.7 83.7 0 0 1 82.52 72H192a28 28 0 0 0-28 28v40a28 28 0 0 0 28 28h16a28 28 0 0 0 28-28v-56a107.34 107.34 0 0 0-31.27-76.15M64 140a4 4 0 0 1 4 4v40a4 4 0 0 1-4 4H48a4 4 0 0 1-4-4v-44Zm148 44a4 4 0 0 1-4 4h-16a4 4 0 0 1-4-4v-40a4 4 0 0 1 4-4h20Z"/>',
};
const HOME = [
    ['pack-up', 'subway-seat', 'attendance', 'pillbox'],
    ['sleep-now', 'coupons', 'visited-map', 'japanese-kana', 'watch-workout'],
  ],
  DOCK = ['todo-app', 'memo-agent', 'kagong', 'listen-study'],
  TA = ['hallboard', 'witcher3-guide', 'wallcal', 'todo-app', 'kagong', 'listen-study', 'visited-map'],
  WA = { gym: 'w-watch-workout', rec: 'w-memo', seat: 'w-subway-watch', face: 'w-face' },
  nick = {
    'sleep-now': '당겨 쓰면',
    'subway-seat': '지하철',
    'listen-study': '듣기',
    'japanese-kana': '가나 2주',
    'watch-workout': '운동 자세',
  };
const S = {
  t: 470,
  rain: true,
  wall: 1,
  c: { win: [], tab: '', tabs: [], max: {}, pos: {} },
  dev: 'p',
  app: null,
  page: 0,
  hist: [],
  cur: '',
  lock: 0,
  shade: 0,
  recent: 0,
  day: null,
  hide: {},
  seen: {},
  qs: { wifi: 1, bt: 1, dnd: 0, torch: 0 },
  br: 100,
  tapp: 'hallboard',
  toff: 0,
  w: 'face',
  voice: 0,
  said: '',
  fast: 0,
  jump: null,
  shared: { events: {} },
};
const EV = {
  '12-29': ['헬스'],
  '12-31': ['연말 모임'],
  '1-1': ['신정'],
  '1-6': ['치과'],
  '1-12': ['발표'],
  '1-15': ['독서 모임'],
};
const $ = (q) => document.querySelector(q),
  E = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]),
  ph = (n) => `<svg viewBox="0 0 256 256">${IC[n]}</svg>`;
const m0 = (t) => ((Math.round(t) % 1440) + 1440) % 1440,
  sh = (t) => {
    t = m0(t);
    return (((t / 60) | 0) % 12 || 12) + ':' + String(t % 60).padStart(2, '0');
  },
  hm = (t) => {
    t = m0(t);
    const h = (t / 60) | 0,
      m = t % 60;
    return (h < 12 ? '오전 ' : '오후 ') + (h % 12 || 12) + '시' + (m ? ' ' + m + '분' : '');
  },
  du = (m) => {
    m = Math.max(0, Math.round(m));
    const h = (m / 60) | 0;
    return (h ? h + '시간 ' : '') + (m % 60 || !h ? (m % 60) + '분' : '');
  };
const P = [
    ['집', 0, 480],
    ['지하철', 480, 540],
    ['회사', 540, 1080],
    ['지하철', 1080, 1140],
    ['헬스장', 1140, 1200],
    ['카페', 1200, 1310],
    ['집', 1310, 1440],
  ],
  pi = () => P.findIndex((p) => S.t >= p[1] && S.t < p[2]),
  pl = () => P[pi()][0];
const UP = 465,
  DN = 1040,
  sun = () => S.t >= UP && S.t < DN,
  wet = () => S.rain && ((S.t >= 480 && S.t < 660) || (S.t >= 1080 && S.t < 1260)),
  temp = () => Math.round(5 + 4 * Math.sin(((S.t - 620) / 1440) * 2 * Math.PI) - (S.rain ? 1 : 0)),
  umb = () =>
    !S.rain
      ? ''
      : S.t < 480
        ? '오전 8~11시'
        : S.t < 660
          ? '오전 11시까지'
          : S.t < 1080
            ? '오후 6~9시'
            : S.t < 1260
              ? '오후 9시까지'
              : '';
const sky = () =>
  Math.min(Math.abs(S.t - UP), Math.abs(S.t - DN)) < 45
    ? ['#46507f', '#eba583']
    : sun()
      ? wet()
        ? ['#61758d', '#a5b2bf']
        : ['#4f92dc', '#cfe4f7']
      : ['#0c1230', '#2c386a'];

const btn = (a, h, c = '', x = '') => `<button data-a="${a}" class="${c}" ${x}>${h}</button>`,
  img = (k) => `<img src="${I[k]}" alt="">`;
const ico = {
  r: '<svg width="17" height="17" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 3v12M9 3v12M14 3v12"/></svg>',
  h: '<svg width="17" height="17" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="14" height="14" rx="4.500"/></svg>',
  b: '<svg width="17" height="17" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L5 9l7 7"/></svg>',
};
function wall(id) {
  const s = sky(),
    [a, mm, b] =
      s[0] === '#4f92dc'
        ? ['#2f6fc4', '#5f9be0', '#a3cbef']
        : s[0] === '#61758d'
          ? ['#46596f', '#6b829a', '#93a7b9']
          : s[0] === '#46507f'
            ? ['#3c4da3', '#b975b5', '#ffab85']
            : ['#0b1130', '#1d2963', '#46377f'];
  return `<svg class="wpp" viewBox="0 0 360 748" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g${id}" x2=".3" y2="1"><stop stop-color="${a}"/><stop offset=".55" stop-color="${mm}"/><stop offset="1" stop-color="${b}"/></linearGradient><linearGradient id="h${id}" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".34"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="k${id}" x2="1" y2="1"><stop stop-color="#0b1740" stop-opacity="0"/><stop offset="1" stop-color="#0b1740" stop-opacity=".32"/></linearGradient></defs><rect width="360" height="748" fill="url(#g${id})"/><path d="M-40 520C60 300 190 470 420 160V420C250 610 140 500-40 748Z" fill="url(#h${id})"/><path d="M-40 640C90 430 230 600 420 330V748H-40Z" fill="url(#k${id})"/><path d="M-40 720C120 560 260 700 420 500V748H-40Z" fill="url(#h${id})" opacity=".6"/>${wet() ? `<rect width="360" height="748" fill="#39465a" opacity=".28"/>` : ''}</svg>`;
}
const bat = () => Math.max(16, (98 - (S.t > 360 ? S.t - 360 : 0) / 15) | 0),
  bars = () =>
    `<span class="r">${S.qs.dnd ? ph('bell-slash-bold') : ''}${S.qs.bt ? ph('bluetooth-bold') : ''}${S.qs.wifi ? ph('wifi-high-fill') : ''}${ph('cell-signal-full-fill')}<span class="bt"><i>${bat()}</i></span></span>`;

/* 앱 화면은 저마다 한 장짜리 페이지다. 한 번 연 것은 닫아도 살려 둔다 */
const FM = new Map();
const ctx = () => ({ type: 'ctx', t: S.t, rain: S.rain, place: pl(), shared: S.shared });
function frame(id, file, host, k, cls = '') {
  let f = FM.get(id);
  if (f) return f;
  const el = document.createElement('div');
  el.className = 'fr ' + cls;
  el.dataset.k = k || '';
  const i = document.createElement('iframe');
  i.title = N[k] ? N[k][0] : file;
  i.setAttribute('allow', 'autoplay');
  // allow-same-origin 을 빼서 앱이 방문자 브라우저에 아무것도 남기지 못하게 한다
  i.setAttribute('sandbox', 'allow-scripts allow-forms allow-popups');
  if (k) el.innerHTML = `<div class="spl">${img(k)}</div>`;
  el.prepend(i);
  host.append(el);
  f = { id, el, i, k, file, bar: { fg: '#1c1e23', nav: 'transparent', navfg: '#2a2e36' }, ok: 0 };
  FM.set(id, f);
  i.src = `/demo/apps/${file}.html`;
  return f;
}
const post = (f, m) => f && f.ok && f.i.contentWindow.postMessage(m, '*');
// 도구 글의 「Now 대화창」에서 왔으면 Now 가 준비된 뒤 대화를 연다
function chat() {
  const f = FM.get('c:now-web');
  if (!CHAT || !f?.ok) return;
  CHAT = 0;
  post(f, { type: 'chat' });
}
const vis = (f) => f.id[0] === 'h' || f.el.classList.contains('on');
let TICK = 0;
function tell() {
  if (TICK) return;
  TICK = requestAnimationFrame(() => {
    TICK = 0;
    for (const f of FM.values()) if (vis(f)) post(f, ctx());
  });
}
addEventListener('message', (e) => {
  const m = e.data || {};
  let f;
  for (const x of FM.values()) if (x.i.contentWindow === e.source) f = x;
  if (!f) return;
  const T = m.type;
  if (T === 'ready') {
    f.ok = 1;
    f.el.classList.add('ok');
    post(f, ctx());
    chat();
    if (f.id === 'w:gym' && S.fast) post(f, { type: 'speed', v: 5 });
  } else if (T === 'bar') {
    f.bar = m;
    over();
  } else if (T === 'toast') toast(m.text, { t: '.tab', c: '.cs' }[f.id[0]] || '.ph');
  else if (T === 'exit') {
    f.id[0] === 'p' ? X.home() : f.id[0] === 't' ? X.thome() : X.wlist();
    draw();
  } else if (T === 'open') {
    if (f.id === 'w:face') X.wlist();
    else if (f.id[0] === 'h') show(f.k);
    draw();
  } else if (T === 'set') {
    S.shared = { ...S.shared, [m.key]: m.value };
    if (m.key === 'wo') {
      over();
      chrome();
    } else over();
    tell();
  } else if (T === 'memo') {
    S.shared = { ...S.shared, memos: [...(S.shared.memos || []), { text: m.text, at: S.t, from: 'watch' }] };
    S.memo = 1;
    S.hide['memo-agent생각을 적어 뒀어'] = 0;
    tell();
    over();
  } else if (T === 'day') {
    S.day = m.d;
    S.items = m.items;
    S.dayt = f.id[0] === 't' || f.id === 't:wallcal';
    if (S.dayt) S.dev = 'p';
    draw();
  } else if (T === 'say') {
    S.said = m.text;
    if (S.voice && window.speechSynthesis) {
      const u = new SpeechSynthesisUtterance(m.text.replace(/~/g, ''));
      u.lang = 'en-US';
      u.rate = S.fast ? 1.4 : 1;
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
    }
    says();
  } else if (T === 'buzz') {
    const w = $('.wr');
    w.classList.remove('bz');
    void w.offsetWidth;
    w.classList.add('bz');
  }
});
let TT;
function toast(m, q = '.ph') {
  const e = $(q + ' .tst');
  e.textContent = m;
  e.classList.add('on');
  clearTimeout(TT);
  TT = setTimeout(() => e.classList.remove('on'), 2100);
}
const nt = (k, b, s) =>
  btn('open:' + k, `<p>${img(k)}${nick[k] || N[k][0]}, 지금</p><b>${E(b)}</b>${s ? `<span>${E(s)}</span>` : ''}`, 'nt');
function notes() {
  const t = S.t,
    o = [],
    h = S.shared,
    w = h.wo,
    se = h.seat,
    td = h.todos || [
      { n: '세차 예약 전화', t: 735 },
      { n: '화분에 물 주기', t: 1140 },
      { n: '새해 달력 주문', t: 1200 },
    ],
    cp = h.coupons,
    pi = h.pills;
  if (w && w.guide && w.on) o.push(['watch-workout', w.guide.name + ' form', w.guide.label]);
  if (S.memo) o.push(['memo-agent', '생각을 적어 뒀어', '워치에서 녹음한 것']);
  if (S.rain && t >= 390 && t < 480) o.push(['pack-up', '우산 챙겨', '오전 8~11시에 비']);
  if (se && se.on) {
    const [a, b] = se.leave.split(':').map(Number),
      l = a * 60 + b;
    if (t >= l - 12 && t < l) o.push(['subway-seat', du(l - t) + ' 뒤 나가기', se.leave + ' 차, ' + se.verdict]);
  }
  const d = td.find((x) => !x.done && t >= x.t && t < x.t + 45);
  if (d) o.push(['todo-app', d.n, '정한 시각이야']);
  if (t >= 1080 && t < 1130) o.push(['attendance', '8시간 일했어', '맞으면 확정']);
  if (t >= 1210 && t < 1240) o.push(['visited-map', '1년 전 왔던 카페', '그때 찍은 사진']);
  if (t >= 1240 && t < 1300 && (!cp || cp.some((c) => c.end === '2026-12-30')))
    o.push(['coupons', '내일 끝나는 쿠폰 한 장', '아메리카노 한 잔']);
  if (t >= 1300 && t < 1360 && !(pi && pi[11] && pi[13] && pi[14])) o.push(['pillbox', '밤에 할 것이 남았어', '누르면 기록돼']);
  if (t >= 1380 || t < 120) o.push(['sleep-now', `지금 자면 ${hm(t + 435)} 기상`, '']);
  return o.filter((x) => !S.hide[x[0] + x[1]]);
}
/* 폰 */
const app = (x) => btn('open:' + x, img(x) + (nick[x] || N[x][0]) + '<span class="n" hidden>1</span>', '', `data-ic="${x}"`);
function initHome() {
  $('.hm0').innerHTML =
    `<div class="bgw"></div><div class="pg"><div><div class="wgt" data-w="wallcal" style="height:290px"></div><div class="wgt" data-w="pack-up" style="height:84px"></div><div class="ic">${HOME[0].map(app).join('')}</div></div><div><div class="wgt" data-w="pillbox" style="height:158px"></div><div class="ic">${HOME[1].map(app).join('')}</div></div></div><div class="dots">${btn('page:0', '', '', 'aria-label="홈 첫째 장"')}${btn('page:1', '', '', 'aria-label="홈 둘째 장"')}</div><div class="ic dock">${DOCK.map(app).join('')}</div>`;
  for (const h of document.querySelectorAll('[data-w]')) {
    const f = frame('h:' + h.dataset.w, 'w-' + h.dataset.w, h, h.dataset.w);
    f.el.classList.add('on');
    f.el.querySelector('.spl').remove();
  }
}
let LAST = null,
  WK = '';
function wallp() {
  const k = [sky(), wet()].join();
  if (k === WK && (!HM || $('.bgw').innerHTML)) return;
  WK = k;
  if (HM) $('.bgw').innerHTML = wall('p');
  $('.tbg').innerHTML = wall('t');
  $('.cbg').innerHTML = wall('c');
}
function phone() {
  const k = S.app;
  $('.ph').classList.toggle('bl', !!S.shade);
  $('.ph').classList.toggle('rec', !!S.recent);
  $('.pg').style.transform = `translateX(${-360 * S.page}px)`;
  document.querySelectorAll('.dots button').forEach((b, i) => b.classList.toggle('on', i === S.page));
  if (k !== LAST) {
    const o = FM.get('p:' + LAST);
    if (o && !S.recent) {
      o.el.classList.remove('on', 'opn');
      if (!k) {
        o.el.style.transformOrigin = S.org || '50% 80%';
        o.el.classList.add('cls');
        setTimeout(() => o.el.classList.remove('cls'), 250);
      }
    } else if (o) o.el.classList.remove('on');
    LAST = k;
    if (k) {
      const f = frame('p:' + k, k, $('.pa'), k);
      f.el.classList.remove('cls');
      f.el.classList.add('on');
      f.el.style.transformOrigin = S.org || '50% 60%';
      if (!S.nan) f.el.classList.add('opn');
      post(f, ctx());
    }
    S.nan = 0;
  }
  for (const f of FM.values())
    if (f.id[0] === 'p') {
      const i = S.hist.indexOf(f.k);
      f.el.classList.toggle('h', i >= 0);
      f.el.style.order = i;
    }
  over();
}
function over() {
  // 알림은 폰을 보고 있을 때만 센다. 시계에서 생긴 알림은 폰으로 넘어가면 뜬다
  if (!HM || S.dev !== 'p') return;
  const k = S.app,
    f = FM.get('p:' + k),
    ns = notes(),
    now = Date.now(),
    B = f && !S.shade && !S.recent ? f.bar : { fg: '#fff', nav: 'transparent', navfg: '#fff' };
  for (const x in S.seen) if (!ns.some((n) => n[0] + n[1] === x)) delete S.seen[x];
  for (const n of ns) S.seen[n[0] + n[1]] ||= now;
  const up = S.lock || S.shade || S.recent || S.qs.dnd ? [] : ns.filter((n) => now - S.seen[n[0] + n[1]] < 4500 && n[0] !== k);
  S.up = up.length;
  document.querySelectorAll('[data-ic]').forEach((b) => (b.lastChild.hidden = !ns.some((n) => n[0] === b.dataset.ic)));
  const w = S.shared.wo,
    md =
      w && w.on
        ? `<div class="nt md"><p>${ph('book-open-bold')}오디오북</p><b>${w.book ? '▶ 재생 중' : '⏸ 세트 동안 멈춤'}</b><span>워치 운동이 멈추고 다시 틀어</span></div>`
        : '',
    D = S.day && S.day.split('-').map(Number),
    dk = D && D[1] + '-' + D[2];
  const h = `${up.length ? `<div class="hu">${up.map((x) => nt(...x)).join('')}</div>` : ''}${D ? `<div class="sheet"><h3>${D[1]}월 ${D[2]}일</h3>${[...(S.items || (EV[dk] || []).map((text) => ({ text }))), ...(S.shared.events[dk] || []).filter((x) => !(S.items || []).some((i) => i.text === x)).map((text) => ({ text }))].map((x) => `<p>${x.time ? `<span style="color:#6B7079">${E(x.time)}</span> ` : ''}${E(x.text)}</p>`).join('') || '<p style="color:#8a909c">일정 없음</p>'}<form class="in"><input name="v" maxlength="12" placeholder="일정 이름" aria-label="일정 이름"><button>넣기</button></form></div>` : ''}${S.recent ? (S.hist.length ? btn('clr', '모두 닫기', 'rcx') : '<p class="no">최근에 연 앱이 없어</p>') : ''}${
    S.shade
      ? `<div class="shd"><h3>${sh(S.t)}</h3>12월 29일 화요일<div class="qs">${[
          ['wifi', 'wifi-high-bold', '와이파이'],
          ['bt', 'bluetooth-bold', '블루투스'],
          ['dnd', 'bell-slash-bold', '방해 금지'],
          ['torch', 'flashlight-bold', '손전등'],
        ]
          .map((x) => btn('q:' + x[0], ph(x[1]) + x[2], S.qs[x[0]] ? 'on' : ''))
          .join(
            '',
          )}</div><input type="range" min="30" max="100" value="${S.br}" data-v="br" style="--p:${(S.br - 30) / 0.7}%" aria-label="화면 밝기">${md}${ns.map((x) => nt(...x)).join('') || (md ? '' : '<p style="text-align:center;margin-top:40px;color:#aeb4c0">알림 없음</p>')}${ns.length ? btn('clrn', '모두 지우기', 'cl') : ''}</div>`
      : ''
  }${btn('shade', `<span>${sh(S.t)}</span>${bars()}`, 'sb', `aria-label="알림 창" style="color:${D && !k ? '#fff' : B.fg}"`)}<div class="nv" style="background:${D ? '#fff' : B.nav};color:${D ? '#2a2e36' : B.navfg}">${btn('recent', ico.r, '', 'aria-label="최근 앱"')}${btn('home', ico.h, '', 'aria-label="홈"')}${btn('back', ico.b, '', 'aria-label="뒤로"')}</div>${S.lock === 2 ? btn('unlock', `${wall('l')}<span style="position:relative;display:block"><h3>${sh(S.t)}</h3>12월 29일 화요일${ns.map((x) => `<div class="nt"><p>${img(x[0])}${nick[x[0]] || N[x[0]][0]}</p><b>${E(x[1])}</b>${E(x[2])}</div>`).join('')}</span><small>누르면 열려</small>`, 'lk') : S.lock === 1 ? btn('power', '', 'offs', 'aria-label="화면 켜기"') : ''}`;
  const o = $('.po');
  if (o.dataset.h !== h && !(D && o.contains(document.activeElement) && document.activeElement.value)) {
    o.dataset.h = h;
    o.innerHTML = h;
    delete o.dataset.h;
    o._h = h;
  }
  $('.ph .dim').style.opacity = (100 - S.br) / 100;
}
/* 태블릿 */
let TL = '';
function tablet() {
  const k = S.tapp;
  if (k) {
    const f = frame(
      't:' + k,
      k === 'wallcal' ? 'w-wallcal' : k,
      $('.tab .app'),
      k,
      k === 'wallcal' ? 'cal' : k === 'hallboard' || k === 'witcher3-guide' ? '' : 'nar',
    );
    if (TL !== k) {
      for (const x of FM.values()) if (x.id[0] === 't') x.el.classList.remove('on', 'opn');
      f.el.classList.add('on', 'opn');
      post(f, ctx());
    }
  } else for (const x of FM.values()) if (x.id[0] === 't') x.el.classList.remove('on');
  TL = k;
  $('.to').innerHTML =
    `${k ? '' : `<div class="th0"><div><h3>${sh(S.t)}</h3>12월 29일 화요일</div><div class="ic">${TA.map((x) => btn('topen:' + x, img(x) + N[x][0])).join('')}</div></div>`}<div class="tn"><span class="d">${TA.map((x) => btn('topen:' + x, img(x), x === k ? 'on' : '', `aria-label="${N[x][0]}"`)).join('')}</span>${btn('thome', ico.h, 'g', 'aria-label="태블릿 홈"')}${btn('tback', ico.b, 'g', 'aria-label="태블릿 뒤로"')}</div>${S.toff ? btn('tpow', '', 'offs', 'aria-label="태블릿 화면 켜기"') : ''}`;
}
/* 시계 */
let WL = '';
function watch() {
  const w = S.w;
  if (w !== 'list') {
    const f = frame('w:' + w, WA[w], $('.wv .app'));
    if (WL !== w) {
      for (const x of FM.values()) if (x.id[0] === 'w') x.el.classList.remove('on', 'opn');
      f.el.classList.add('on');
      if (w !== 'face') f.el.classList.add('opn');
      post(f, ctx());
    }
  } else for (const x of FM.values()) if (x.id[0] === 'w') x.el.classList.remove('on');
  $('.wl').hidden = w !== 'list';
  if (!$('.wl').innerHTML)
    $('.wl').innerHTML =
      `<p>앱</p>${btn('w:gym', img('watch-workout') + '운동')}${btn('w:rec', img('memo-agent') + '생각 비서')}${btn('w:seat', img('subway-seat') + '지하철')}${btn('wface', img('watch-face') + '시계 화면')}`;
  WL = w;
  $('.wm').innerHTML =
    w === 'gym'
      ? `<div class="r">${btn('jump:next', '다음 단계')}${btn('jump:cardio', '유산소로')}${btn('fast', '5배로', S.fast ? 'on' : '')}</div><div class="say"></div>`
      : w === 'face'
        ? `<div class="r">${btn('face:1', '하늘', S.face !== 0 ? 'on' : '')}${btn('face:0', '바늘', S.face === 0 ? 'on' : '')}</div>`
        : '';
  says();
}
function says() {
  const e = $('.say');
  if (!e) return;
  e.innerHTML = `<b>${ph('headphones-bold')}이어폰${btn('voice', S.voice ? '소리 끄기' : '소리 켜기')}</b>${E(S.said || '시작하면 다음 할 것을 읽어 줘')}`;
}
/* 노트북: 웹앱은 브라우저 탭, PC 앱은 창 */
const kind = (k) => PC[k][0],
  inBr = (k) => kind(k) !== 'app',
  LIVE = (k) => /sungd\.uk/.test(PC[k][1]);
function copen(k) {
  const c = S.c,
    w = inBr(k) ? 'br' : k;
  if (w === 'br') {
    if (!c.tabs.includes(k)) c.tabs = [...c.tabs, k].slice(-5);
    c.tab = k;
  }
  c.win = [...c.win.filter((x) => x !== w), w];
  c.min = { ...c.min, [w]: 0 };
}
const SZ = {
  br: [118, 26, 1204, 790],
  maccal: [180, 40, 1080, 712],
  switchboard: [330, 120, 780, 556],
  'galaxy-voice-bridge': [470, 250, 500, 336],
  'claude-watch': [250, 70, 860, 660],
  'mac-like': [230, 50, 1000, 720],
};
// PC 앱도 폰 앱과 같은 iframe 이다. 창을 닫으면 함께 치운다
function fill(host, k) {
  if (LIVE(k)) return;
  drop(k);
  const f = frame('c:' + k, k, host, k);
  f.el.classList.add('on');
}
function drop(k) {
  const f = FM.get('c:' + k);
  if (f) f.el.remove();
  FM.delete('c:' + k);
}
function pane(k) {
  return LIVE(k) ? `<iframe src="https://${PC[k][1]}/" title="${N[k][0]}" loading="lazy"></iframe>` : '';
}
function pc() {
  const c = S.c,
    box = $('.wins');
  if (!$('.dk').innerHTML)
    $('.dk').innerHTML = Object.keys(PC)
      .map((k) => btn('go2:' + k, img(k) + N[k][0]))
      .join('');
  for (const w of [...box.children]) if (!c.win.includes(w.dataset.w)) (w.remove(), drop(w.dataset.w));
  c.win.forEach((w, z) => {
    let e = box.querySelector(`[data-w="${w}"]`);
    if (!e) {
      e = document.createElement('div');
      e.dataset.w = w;
      e.className = 'win ' + (w === 'br' ? 'br' : '');
      e.innerHTML = `<div class="tb0"><div class="ttl">${w === 'br' ? '' : img(w) + N[w][0]}</div>${btn('cmin:' + w, '<svg viewBox="0 0 12 12"><path d="M2 6h8"/></svg>', '', 'aria-label="내리기"')}${btn('cmax:' + w, '<svg viewBox="0 0 12 12"><rect x="2" y="2" width="8" height="8" rx="1"/></svg>', '', 'aria-label="키우기"')}${btn('cclose:' + w, '<svg viewBox="0 0 12 12"><path d="M2.500 2.500l7 7M9.500 2.500l-7 7"/></svg>', 'x', 'aria-label="닫기"')}</div>${w === 'br' ? '<div class="ab"><svg viewBox="0 0 40 16"><path d="M8 3L3 8l5 5M3 8h10M24 3l5 5-5 5M29 8H19"/></svg><span class="url"></span><span class="ex"></span></div>' : ''}<div class="bd">${w === 'br' ? '' : pane(w)}</div>`;
      box.append(e);
      if (w !== 'br') fill(e.querySelector('.bd'), w);
    }
    const p = c.max[w] ? [0, 0, 1440, 848] : c.pos[w] || SZ[w];
    e.style.cssText = `left:${p[0]}px;top:${p[1]}px;width:${p[2]}px;height:${p[3]}px;z-index:${z + 1}`;
    e.classList.toggle('mx', !!c.max[w]);
    e.hidden = !!(c.min || {})[w];
    e.classList.toggle('top0', z === c.win.length - 1);
    if (w === 'br') {
      e.querySelector('.ttl').innerHTML = c.tabs
        .map(
          (k) =>
            `<span class="tab0 ${k === c.tab ? 'on' : ''}">${btn('ctab:' + k, (kind(k) === 'ext' ? '' : img(k)) + `<b>${kind(k) === 'ext' ? PC[k][1] : N[k][0]}</b>`)}${btn('ctabx:' + k, '×', '', 'aria-label="탭 닫기"')}</span>`,
        )
        .join('');
      const u = PC[c.tab];
      e.querySelector('.url').textContent = u[0] === 'ext' ? 'example.com' : LIVE(c.tab) ? u[1] : 'localhost/' + u[1];
      e.querySelector('.ex').innerHTML = ['reader-view', 'reading-assistant', 'kagong-ext']
        .map((k) => btn('go2:' + k, img(k), k === c.tab ? 'on' : '', `title="${N[k][0]}"`))
        .join('');
      const b = e.querySelector('.bd');
      for (const x of [...b.children]) if (!c.tabs.includes(x.dataset.t)) (x.remove(), drop(x.dataset.t));
      for (const k of c.tabs) {
        let x = b.querySelector(`[data-t="${k}"]`);
        if (!x) {
          x = document.createElement('div');
          x.dataset.t = k;
          x.innerHTML = pane(k);
          b.append(x);
          fill(x, k);
        }
        x.hidden = k !== c.tab;
      }
    }
  });
  $('.tk0').innerHTML =
    `<span class="mid">${btn('cwin:br', `<svg viewBox="0 0 24 24" class="gb"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>`, c.tabs.length ? 'on' : '', 'aria-label="브라우저"')}${Object.keys(
      PC,
    )
      .filter((k) => !inBr(k))
      .map((k) => btn('cwin:' + k, img(k), c.win.includes(k) ? 'on' : '', `aria-label="${N[k][0]}"`))
      .join('')}</span><span class="ck">${hm(S.t)}<br>12월 29일</span>`;
}
let DG = null;
document.addEventListener('pointerdown', (e) => {
  const t = e.target.closest('.tb0');
  const w = e.target.closest('.win');
  if (w && S.c.win.at(-1) !== w.dataset.w && !e.target.closest('button')) {
    copenw(w.dataset.w);
    pc();
  }
  if (!t || e.target.closest('button') || S.c.max[w.dataset.w]) return;
  const k = w.dataset.w;
  DG = { k, x: e.clientX, y: e.clientY, p: [...(S.c.pos[k] || SZ[k])], s: $('.cs').getBoundingClientRect().width / 1440 };
  t.setPointerCapture(e.pointerId);
  box0(1);
});
const copenw = (w) => (S.c.win = [...S.c.win.filter((x) => x !== w), w]),
  box0 = (v) => $('.wins').classList.toggle('dr', !!v);
document.addEventListener('pointermove', (e) => {
  if (!DG) return;
  const p = DG.p;
  S.c.pos[DG.k] = [
    Math.max(-p[2] + 160, Math.min(1300, p[0] + (e.clientX - DG.x) / DG.s)),
    Math.max(0, Math.min(780, p[1] + (e.clientY - DG.y) / DG.s)),
    p[2],
    p[3],
  ];
  const q = S.c.pos[DG.k],
    w = document.querySelector(`.win[data-w="${DG.k}"]`);
  w.style.left = q[0] + 'px';
  w.style.top = q[1] + 'px';
});
document.addEventListener('pointerup', () => {
  if (DG) {
    DG = null;
    box0(0);
  }
});
/* 바깥: 카드에서 고르면 그 앱이 사는 기기 하나만 보인다 */
const DVN = { p: '폰', t: '태블릿', w: '시계', c: 'PC' };
function fit() {
  const W = $('.stage').clientWidth - 48,
    H = Math.max(560, Math.min(760, innerHeight - 372)),
    K =
      innerWidth <= 860
        ? {
            p: Math.max(0.74, Math.min(1, (innerWidth - 40) / 378, (innerHeight - 250) / 766)),
            t: 0.44,
            w: Math.min(0.68, (innerWidth - 110) / 500),
            c: 0.44,
          }
        : {
            p: H / 766,
            t: Math.min(W / 1556, (H - 20) / 1000),
            w: Math.min(0.86, (H - 110) / 752),
            c: Math.min(W / 1560, (H - 10) / 986),
          };
  for (const d in K) $(`[data-d="${d}"] .sz`).style.setProperty('--k', K[d].toFixed(4));
}
const it = (k) => btn('go2:' + k, `${img(k)}<span>${N[k][0]}</span>`, k === S.cur ? 'on' : '', `title="${N[k][0]}"`);
let ST = '';
function chrome() {
  $('.ctl').hidden = S.dev === 'c';
  document.querySelectorAll('.dv').forEach((d) => d.classList.toggle('act', d.dataset.d === S.dev));
  const h = `<div class="dv0"><button data-all>← 모두 보기</button>${Object.keys(DVN)
    .map((d) => `<button data-dev="${d}" class="${d === S.dev ? 'on' : ''}">${DVN[d]}</button>`)
    .join('')}</div><div class="ics">${Object.keys(N)
    .filter((k) => N[k][2] === S.dev)
    .map(it)
    .join('')}</div>`;
  if (ST !== h) {
    const e = $('.ics'),
      x = e ? e.scrollLeft : 0;
    $('.strip').innerHTML = h;
    ST = h;
    $('.ics').scrollLeft = x;
    const o = $('.ics .on');
    if (o && (o.offsetLeft < x || o.offsetLeft + o.offsetWidth > x + $('.ics').clientWidth))
      $('.ics').scrollLeft = o.offsetLeft - 60;
  }
  $('.tm').innerHTML = `${hm(S.t)}<small>${pl()}</small>`;
  $('.bn').innerHTML = P.map(
    (p, i) =>
      `<button data-a="at:${i}" title="${p[0]}" style="flex:${p[2] - p[1]}" class="${i === pi() ? 'on' : ''}">${p[2] - p[1] > 100 ? p[0] : ''}</button>`,
  ).join('');
  const r = $('.sl input');
  if (+r.value !== S.t) r.value = S.t;
  document.querySelectorAll('.c button').forEach((b) => b.classList.toggle('on', (b.dataset.a === 'rain:1') === S.rain));
  fit();
}
let HM = 0,
  WY = 0;
// 보이는 기기만 그린다. 앱 화면은 그 기기를 처음 볼 때 받는다
function draw() {
  $('.dm').classList.toggle('all', !!S.wall);
  if (S.wall) return;
  if (S.dev === 'p' && !HM) {
    HM = 1;
    initHome();
  }
  wallp();
  ({ p: phone, t: tablet, w: watch, c: pc })[S.dev]();
  chrome();
  tell();
}
function toWall() {
  S.wall = 1;
  S.cur = '';
  draw();
  scrollTo(0, WY);
}
let CHAT = 0;
function show(k, push = 1) {
  if (INSIDE[k]) {
    k = INSIDE[k];
    CHAT = 1;
  }
  if (!N[k]) return false;
  const first = S.wall;
  if (first) WY = scrollY;
  S.cur = k;
  S.dev = N[k][2];
  S.wall = 0;
  if (PC[k]) {
    copen(k);
    go(k, push, first);
    chat();
    return true;
  }
  S.day = null;
  if (k === 'wallcal') {
    S.app = null;
    S.page = 0;
    S.recent = S.shade = S.lock = 0;
  } else if (k === 'hallboard' || k === 'witcher3-guide') {
    S.tapp = k;
    S.toff = 0;
  } else if (k === 'watch-face') S.w = 'face';
  else if (k === 'watch-workout' && push !== 2) S.w = 'gym';
  else {
    S.nan = S.recent;
    S.app = k;
    S.dev = 'p';
    S.shade = S.recent = S.lock = 0;
    S.hist = [k, ...S.hist.filter((x) => x !== k)].slice(0, 6);
  }
  go(k, push, first);
  return true;
}
// 카드에서 들어오면 기록을 하나 쌓아, 브라우저 뒤로가 목록으로 돌아가게 한다
function go(k, push, first) {
  if (push) history[first ? 'pushState' : 'replaceState']({ dm: first ? 1 : history.state?.dm }, '', '#' + k);
  draw();
  if (first) scrollTo(0, 0);
}
const X = {
  cwin: (k) => {
    const c = S.c;
    S.dev = 'c';
    if (c.win.at(-1) === k && !(c.min || {})[k]) c.min = { ...c.min, [k]: 1 };
    else copen(k === 'br' ? c.tab || 'now-web' : k);
  },
  cclose: (k) => {
    S.c.win = S.c.win.filter((x) => x !== k);
    if (k === 'br') for (const t of S.c.tabs.splice(0)) drop(t);
  },
  cmin: (k) => (S.c.min = { ...S.c.min, [k]: 1 }),
  cmax: (k) => (S.c.max[k] = !S.c.max[k]),
  ctab: (k) => {
    S.c.tab = k;
    S.cur = k;
  },
  ctabx: (k) => {
    const c = S.c;
    c.tabs = c.tabs.filter((x) => x !== k);
    if (!c.tabs.length) X.cclose('br');
    else if (c.tab === k) c.tab = c.tabs[0];
  },
  open: (k) => {
    for (const n of notes()) if (n[0] === k) S.hide[n[0] + n[1]] = 1;
    if (k === 'memo-agent') S.memo = 0;
    show(k, 2);
  },
  go2: (k) => show(k),
  page: (v) => (S.page = +v),
  power: () => {
    S.lock = S.lock === 1 ? 2 : 1;
    S.shade = S.recent = 0;
  },
  unlock: () => (S.lock = 0),
  shade: () => {
    S.shade = !S.shade;
    S.recent = 0;
  },
  recent: () => {
    S.recent = !S.recent;
    S.shade = 0;
  },
  clr: () => {
    for (const k of S.hist) {
      const f = FM.get('p:' + k);
      if (f) {
        f.el.remove();
        FM.delete('p:' + k);
      }
    }
    S.hist = [];
    S.recent = 0;
    X.home();
  },
  clrn: () => {
    for (const n of notes()) S.hide[n[0] + n[1]] = 1;
    S.shade = 0;
  },
  q: (k) => (S.qs[k] = S.qs[k] ? 0 : 1),
  topen: (k) => {
    S.tapp = k;
    S.dev = 't';
  },
  thome: () => (S.tapp = null),
  tback: () => {
    const f = FM.get('t:' + S.tapp);
    if (f && f.ok && !['hallboard', 'wallcal', 'witcher3-guide'].includes(S.tapp)) post(f, { type: 'back' });
    else S.tapp = null;
  },
  tpow: () => (S.toff = !S.toff),
  whome: () => (S.w = S.w === 'face' ? 'list' : 'face'),
  wback: () => {
    const f = FM.get('w:' + S.w);
    if (S.w === 'list') S.w = 'face';
    else if (S.w !== 'face') {
      if (S.w === 'gym' && f.ok) post(f, { type: 'back' });
      else S.w = 'list';
    }
  },
  wlist: () => (S.w = 'list'),
  wface: () => {
    S.w = 'face';
    X.face(S.face === 0 ? 1 : 0);
  },
  w: (v) => {
    S.w = v;
    S.dev = 'w';
  },
  face: (v) => {
    S.face = +v;
    post(FM.get('w:face'), { type: 'face', n: +v });
  },
  jump: (v) => post(FM.get('w:gym'), { type: 'jump', to: v }),
  fast: () => {
    S.fast = S.fast ? 0 : 1;
    post(FM.get('w:gym'), { type: 'speed', v: S.fast ? 5 : 1 });
  },
  voice: () => {
    S.voice = S.voice ? 0 : 1;
    if (!S.voice && window.speechSynthesis) speechSynthesis.cancel();
  },
  home: () => {
    S.shade = S.recent = 0;
    S.app = null;
    S.day = null;
    S.cur = '';
    history.replaceState(history.state, '', location.pathname + location.search);
  },
  back: () => {
    if (S.shade || S.recent) S.shade = S.recent = 0;
    else if (S.day) S.day = null;
    else if (S.app) {
      const f = FM.get('p:' + S.app);
      f.ok ? post(f, { type: 'back' }) : X.home();
    } else S.page = 0;
  },
  rain: (v) => (S.rain = v === '1'),
  at: (i) => (S.t = [470, 510, 640, 1105, 1165, 1225, 1385][i]),
};
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-all]')) {
    if (history.state?.dm) return history.back();
    history.replaceState(0, '', location.pathname + location.search);
    return toWall();
  }
  const v = e.target.closest('[data-dev]');
  if (v) {
    S.dev = v.dataset.dev;
    return draw();
  }
  if (SW) {
    SW = 0;
    return;
  }
  const c = S.recent && e.target.closest('.pa .fr');
  if (c) {
    S.org = '50% 50%';
    return show(c.dataset.k, 2);
  }
  const b = e.target.closest('[data-a]');
  if (!b) return;
  e.preventDefault();
  const s = b.dataset.a,
    i = s.indexOf(':'),
    k = i < 0 ? s : s.slice(0, i);
  if (k === 'open' && b.closest('.ph')) {
    const o = b.getBoundingClientRect(),
      q = $('.ph').getBoundingClientRect();
    S.org = `${((o.left + o.width / 2 - q.left) / q.width) * 100}% ${((o.top + o.height / 2 - q.top) / q.height) * 100}%`;
  }
  X[k](i < 0 ? undefined : s.slice(i + 1));
  if (k !== 'open' && k !== 'go2') draw();
});
/* 쓸어 넘기기 */
let SW = 0,
  PD = null;
document.addEventListener('pointerdown', (e) => {
  SW = 0;
  PD = e.target.matches('input') ? null : { x: e.clientX, y: e.clientY, d: e.target.closest('.ph,.tab') };
  if (PD && PD.d && e.target.closest('.sb,.nv,.tn'))
    try {
      e.target.setPointerCapture(e.pointerId);
    } catch {}
});
document.addEventListener('pointerup', (e) => {
  const p = PD;
  PD = null;
  if (!p || !p.d) return;
  const q = p.d.getBoundingClientRect(),
    dx = (e.clientX - p.x) / q.width,
    dy = (e.clientY - p.y) / q.height,
    y = (p.y - q.top) / q.height;
  let a = '';
  if (p.d.className.startsWith('ph')) {
    if (S.lock === 2 && dy < -0.1) a = 'unlock';
    else if (y < 0.07 && dy > 0.08 && !S.shade) a = 'shade';
    else if (S.shade && dy < -0.12) a = 'shade';
    else if (y > 0.93 && dy < -0.08) a = 'home';
    else if (!S.app && !S.shade && !S.recent && Math.abs(dx) > 0.15 && Math.abs(dy) < 0.12) {
      S.page = dx < 0 ? 1 : 0;
      a = 'nop';
    }
  } else if (y > 0.9 && dy < -0.12) a = 'thome';
  if (a) {
    SW = 1;
    if (X[a]) X[a]();
    draw();
    setTimeout(() => (SW = 0), 60);
  }
});
document.addEventListener('submit', (e) => {
  e.preventDefault();
  const v = e.target.elements.v.value.trim();
  if (!v || !S.day) return;
  const [, m, d] = S.day.split('-').map(Number),
    k = m + '-' + d;
  S.shared = { ...S.shared, events: { ...S.shared.events, [k]: [...(S.shared.events[k] || []), v] } };
  for (const f of FM.values()) if (f.file === 'w-wallcal') post(f, { type: 'event', d: S.day, text: v });
  e.target.reset();
  document.activeElement.blur();
  draw();
});
document.addEventListener('input', (e) => {
  const x = e.target;
  if (x.dataset.v === 'br') {
    S.br = +x.value;
    x.style.setProperty('--p', (S.br - 30) / 0.7 + '%');
    $('.ph .dim').style.opacity = (100 - S.br) / 100;
  } else if (x.matches('.sl input')) {
    S.t = +x.value;
    wallp();
    if (HM) over();
    chrome();
    if (S.dev === 't' && !S.tapp) tablet();
    if (S.dev === 'c') pc();
    tell();
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !S.wall && S.dev === 'p') {
    X.back();
    draw();
  }
});
addEventListener('resize', () => S.wall || chrome());
addEventListener('popstate', () => show(location.hash.slice(1), 0) || toWall());
setInterval(() => {
  if (!S.wall && S.up && notes().filter((n) => Date.now() - (S.seen[n[0] + n[1]] || 0) < 4500).length < S.up) over();
}, 700);
const q = new URLSearchParams(location.search);
if (q.get('t')) S.t = +q.get('t');
if (!show(location.hash.slice(1), 0)) draw();
