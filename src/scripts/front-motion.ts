// 홈, 소개, 이력서, 활동의 움직임. 홈은 역할과 절 제목의 명령을 빨리 치면서 내용도 같이 띄우고, 나머지는 칩과 책 표지만 차례로 띄운다.
// 켤지는 Front.astro 의 <head> 가 정한다(html.hm-hold). 꺼져 있으면 처음부터 다 보인다. 화면끼리 이어지기는 Nav.astro
export {};   // 모듈로 두어 motion.ts 와 이름이 겹치지 않게 한다
const root = document.documentElement;
const all = (s: string) => [...document.querySelectorAll<HTMLElement>(s)];
const hide = (l: HTMLElement[]) => l.forEach((e) => e.classList.add('hm-hid'));
const show = (l: HTMLElement[], gap: number, at = 0, kind = 'hm-up') => l.forEach((e, i) => {
  e.classList.remove('hm-hid');
  e.style.animationDelay = `${at + i * gap}ms`;
  e.classList.add(kind);
});
// 화면 아래 끝에서 조금 올라오면 한 번만
const seen = (els: Element[], fn: (e: any) => void) => {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); fn(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  els.forEach((e) => io.observe(e));
};

function type(e: HTMLElement, ms: number) {
  // 맨 앞의 `$` 는 두고 나머지 글자만 친다. 명령과 이름은 굵기가 달라 마디가 나뉜다
  const nodes = [...e.childNodes].filter((c) => c.nodeName !== 'I').map((c) => (c.firstChild ?? c) as Text), texts = nodes.map((c) => c.data);
  const keys = texts.flatMap((t, i) => [...t].map((_, k) => () => { nodes[i].data = t.slice(0, k + 1); }));
  let n = 0;
  nodes.forEach((c) => { c.data = ''; });
  e.classList.add('hm-cur');
  const step = () => {
    if (n < keys.length) { keys[n++](); setTimeout(step, ms); return; }
    setTimeout(() => e.classList.remove('hm-cur'), 140);
  };
  setTimeout(step, ms);
}

// 커밋 잔디는 빈 칸을 먼저 보이고, 명령이 쳐지면 왼쪽부터 켠다
function dim(e: HTMLElement) {
  let x = 0;
  e.querySelectorAll<HTMLElement>('.hs-mo').forEach((m) => {
    const days = m.querySelectorAll<HTMLElement>('.hs-g i'), off = parseInt(days[0].style.gridRow) - 1;
    m.style.setProperty('--x0', `${x}`);
    ['.hs-c i', '.hs-a a'].forEach((s) => m.querySelectorAll<HTMLElement>(s).forEach((b, j) => { b.style.setProperty('--x', `${x}`); b.style.setProperty('--j', `${j}`); }));
    x += Math.ceil((days.length + off) / 7);
  });
  e.classList.add('hs-wait');
}

// 칸 365개를 따로 움직이면 느린 폰에서 끊긴다. 색 칸을 주마다 한 겹으로 묶어 회색 칸 위에 띄우고, 다 켜지면 걷는다
function light(e: HTMLElement) {
  const weeks: HTMLElement[] = [], first = e.querySelector<HTMLElement>('.hs-mo')!;
  // 자리는 한 번만 잰다. 달마다 재면 그때마다 배치를 다시 계산한다
  const top = first.querySelector('.hs-g')!.getBoundingClientRect().top - first.getBoundingClientRect().top;
  e.querySelectorAll<HTMLElement>('.hs-g').forEach((g) => {
    const days = g.querySelectorAll<HTMLElement>('i'), off = parseInt(days[0].style.gridRow) - 1;
    days.forEach((d, i) => {
      const w = Math.floor((i + off) / 7), y = (i + off) % 7;
      if (!i || !y) {
        const k = document.createElement('span');
        k.className = 'hs-wk';
        k.style.cssText = `--w:${w};top:${top}px`;
        g.parentElement!.append(k);
        weeks.push(k);
      }
      if (d.className === 'k0') return;
      const c = document.createElement('i');
      c.className = d.className;
      c.style.gridRow = `${y + 1}`;
      weeks.at(-1)!.append(c);
    });
  });
  e.classList.replace('hs-wait', 'hs-go');
  Promise.allSettled(e.getAnimations({ subtree: true }).map((a) => a.finished)).then(() => {
    e.classList.remove('hs-go');
    weeks.forEach((k) => k.remove());
  });
}

if (root.classList.contains('hm-hold')) {
  const phone = matchMedia('(max-width: 760px)').matches;
  const [role, ...rest] = all('.hero > div:first-child > *');
  if (role) type(role, 32);
  show(rest, 60, 120);
  if (!phone) show(all('.log .lr'), 45, 160);

  // 폰에서는 로그도 다른 절처럼 맨 아래에 선다
  const heads = role ? all(phone ? '.sec h2, .log .lh span' : '.sec h2') : [];
  const out = new Map(heads.map((h) => {
    const bar = h.parentElement!;
    return [h as Element, [...bar.parentElement!.children, ...bar.children].filter((e) => e !== bar && e !== h && !e.matches('.hs')) as HTMLElement[]];
  }));
  hide(heads);
  out.forEach(hide);
  all('.hs').forEach(dim);
  setTimeout(() => seen(heads, (h) => {
    h.classList.remove('hm-hid');
    type(h, 16);
    show(out.get(h)!, 45, 90);
    const hs = h.closest('.pn')?.querySelector<HTMLElement>('.hs');
    if (hs) light(hs);
  }), 200);
  addEventListener('beforeprint', () => all('.hs-wait').forEach((e) => e.classList.remove('hs-wait')));

  // 소개, 이력서, 활동
  const kids = (g: Element) => [...g.children] as HTMLElement[];
  const chips = all('.ab-dy, .ac-c, .sk .ch'), covers = all('.ab-cv'), jobs = all('.cv .j');
  hide([...chips, ...covers].flatMap(kids).concat(jobs));
  seen(chips, (g) => show(kids(g), 22));
  seen(covers, (g) => show(kids(g), 38, 0, 'hm-drop'));
  seen(jobs, (j) => show([j], 0));
  root.classList.remove('hm-hold');
}
