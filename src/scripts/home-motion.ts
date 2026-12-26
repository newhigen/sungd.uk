// 홈의 움직임. 들어오면 이름이 쳐지고, 내려가면 절 제목의 명령이 쳐진 뒤 내용이 나온다.
// 켤지는 Home.astro 의 <head> 가 정한다(html.hm-hold). 꺼져 있으면 처음부터 다 보인다
export {};   // 모듈로 두어 motion.ts 와 이름이 겹치지 않게 한다
const root = document.documentElement;
const all = (s: string) => [...document.querySelectorAll<HTMLElement>(s)];
const hide = (l: HTMLElement[]) => l.forEach((e) => e.classList.add('hm-hid'));
const show = (l: HTMLElement[], gap: number) => l.forEach((e, i) => {
  e.classList.remove('hm-hid');
  e.style.animationDelay = `${i * gap}ms`;
  e.classList.add('hm-up');
});

function type(e: HTMLElement, ms: number, done: () => void) {
  // 맨 앞의 `$` 는 두고 나머지 글자만 친다. 명령과 이름은 굵기가 달라 마디가 나뉜다
  const nodes = [...e.childNodes].filter((c) => c.nodeName !== 'I').map((c) => (c.firstChild ?? c) as Text), texts = nodes.map((c) => c.data);
  const keys = texts.flatMap((t, i) => [...t].map((_, k) => () => { nodes[i].data = t.slice(0, k + 1); }));
  let n = 0;
  nodes.forEach((c) => { c.data = ''; });
  e.classList.add('hm-cur');
  const step = () => {
    if (n < keys.length) { keys[n++](); setTimeout(step, ms); return; }
    setTimeout(() => { e.classList.remove('hm-cur'); done(); }, 140);
  };
  setTimeout(step, ms);
}

// 커밋 잔디는 빈 칸을 먼저 보이고, 명령이 쳐지면 왼쪽부터 켠다
function dim(e: HTMLElement) {
  let x = 0;
  e.querySelectorAll<HTMLElement>('.hs-mo').forEach((m) => {
    const days = m.querySelectorAll<HTMLElement>('.hs-g i'), off = parseInt(days[0].style.gridRow) - 1;
    days.forEach((d, i) => { d.style.setProperty('--x', `${x + Math.floor((i + off) / 7)}`); d.style.setProperty('--y', `${(i + off) % 7}`); });
    m.querySelectorAll<HTMLElement>('.hs-c i').forEach((b, j) => { b.style.setProperty('--x', `${x}`); b.style.setProperty('--j', `${j}`); });
    x += Math.ceil((days.length + off) / 7);
  });
  e.querySelectorAll<HTMLElement>('.hs-n').forEach((c, i) => { c.style.setProperty('--x', `${(i % 12) * 3}`); c.style.setProperty('--y', `${Math.floor(i / 12) * 2}`); });
  e.classList.add('hs-wait');
}

if (root.classList.contains('hm-hold')) {
  const [name, ...rest] = all('.hero > div:first-child > *');
  hide(rest);
  type(name, 150, () => show(rest, 90));

  // 폰에서는 로그도 다른 절처럼 맨 아래에 선다
  const heads = all(matchMedia('(max-width: 760px)').matches ? '.sec h2, .log .lh span' : '.sec h2');
  const out = new Map(heads.map((h) => {
    const bar = h.parentElement!;
    return [h as Element, [...bar.parentElement!.children, ...bar.children].filter((e) => e !== bar && e !== h && !e.matches('.hs')) as HTMLElement[]];
  }));
  hide(heads);
  out.forEach(hide);
  all('.hs').forEach(dim);
  const seen = new IntersectionObserver((es) => es.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    seen.unobserve(target);
    target.classList.remove('hm-hid');
    type(target as HTMLElement, 30, () => {
      show(out.get(target)!, 60);
      target.closest('.pn')?.querySelector('.hs')?.classList.replace('hs-wait', 'hs-go');
    });
  }), { rootMargin: '0px 0px -8% 0px' });
  setTimeout(() => heads.forEach((h) => seen.observe(h)), 500);
  addEventListener('beforeprint', () => all('.hm-hid, .hs-wait').forEach((e) => e.classList.remove('hm-hid', 'hs-wait')));
  root.classList.remove('hm-hold');
}
