// 도구 목록과 한 편의 움직임. 모양은 styles/motion.css, 목록에서 이어지기는 components/ToolMotion.astro
const all = <T extends HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const once = (els: Element[], fn: (e: any) => void) => {
  const o = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { o.unobserve(e.target); fn(e.target); } }));
  els.forEach((e) => o.observe(e));
};

// 명령이 쳐지고 결과가 이어 나온다
function type(h: HTMLElement) {
  // 맨 앞의 `$` 는 두고 명령과 이름을 이어 친다
  const nodes = [...h.childNodes].filter((c) => c.nodeName !== 'I' && c.nodeName !== 'SPAN').map((c) => (c.firstChild ?? c) as Text), texts = nodes.map((c) => c.data);
  const keys = texts.flatMap((t, i) => [...t].map((_, k) => () => { nodes[i].data = t.slice(0, k + 1); }));
  nodes.forEach((c) => { c.data = ''; });
  h.classList.add('fx-type');
  const out: HTMLElement[] = [];
  for (let e = h.nextElementSibling as HTMLElement | null; e && !e.classList.contains('sx-sh'); e = e.nextElementSibling as HTMLElement | null) {
    if (e.matches('.tl-axis, dialog')) continue;   // 개발 과정은 자라는 선이 드러낸다
    out.push(...(e.matches('.tl-three, .tl-day, .tl-big') ? all(':scope > *', e) : [e]));
  }
  const near = out.filter((e) => e.getBoundingClientRect().top < innerHeight * 1.4);
  near.forEach((e) => (e.style.opacity = '0'));
  let n = 0;
  const step = () => {
    if (n < keys.length) { keys[n++](); setTimeout(step, 26); return; }
    h.classList.remove('fx-type');
    near.forEach((e, i) => { e.style.opacity = ''; e.style.animationDelay = `${i * 70}ms`; e.classList.add('fx-print'); });
  };
  setTimeout(step, 120);
}

// 내려간 만큼 선이 자란다. 되돌아 올라가도 줄지 않는다
function grow(axis: HTMLElement) {
  const line = document.createElement('span'), days = all('.it', axis), root = document.documentElement;
  line.className = 'fx-line';
  axis.prepend(line);
  days.forEach((d) => d.classList.add('fx-wait'));
  let len = 0, running = false;
  const tick = () => {
    const top = axis.getBoundingClientRect().top, from = line.offsetTop;
    const at = days.map((d) => d.querySelector('.dot')!.getBoundingClientRect().top - top);
    const max = at[at.length - 1] - from + 4;
    const bottom = scrollY + innerHeight >= root.scrollHeight - 4;
    const to = Math.max(0, Math.min(max, bottom ? max : innerHeight * .72 - top - from));
    if (to > len) len = Math.min(to, len + Math.max(1.2, (to - len) * .07));
    line.style.height = `${len}px`;
    if (top < innerHeight * .9) days.forEach((d, i) => { if (at[i] <= len + from + 6) d.classList.remove('fx-wait'); });
    if (len < to) requestAnimationFrame(tick); else running = false;
  };
  const run = () => { if (!running) { running = true; requestAnimationFrame(tick); } };
  addEventListener('scroll', run, { passive: true });
  addEventListener('resize', run);
  addEventListener('beforeprint', () => days.forEach((d) => d.classList.remove('fx-wait')));
  run();
}

// 설명이나 번호에 대면(폰에서는 누르면) 그림이 그 자리로 커진다
function near(box: HTMLElement) {
  const img = box.querySelector<HTMLElement>('.tl-clip img')!, pins = all('.tl-pin', box), notes = all('.tl-notes li', box);
  const wide = box.matches('.tl-wide');
  let on = -1;
  const set = (i: number) => {
    on = i;
    box.classList.toggle('fx-near', i >= 0);
    [pins, notes].forEach((l) => l.forEach((e, k) => e.classList.toggle('on', k === i)));
    if (i >= 0) img.style.transformOrigin = `${wide ? pins[i].style.left : '50%'} ${pins[i].style.top}`;
    img.style.transform = i >= 0 ? `scale(${wide ? 2 : 1.55})` : '';
  };
  box.classList.add('fx-zoom');
  [pins, notes].forEach((l) => l.forEach((e, i) => {
    e.addEventListener('pointerenter', (v) => { if (v.pointerType === 'mouse') set(i); });
    e.addEventListener('pointerleave', (v) => { if (v.pointerType === 'mouse') set(-1); });
    e.addEventListener('click', (v) => { if ((v as PointerEvent).pointerType !== 'mouse') set(on === i ? -1 : i); });
  }));
  once([box], () => pins.forEach((p, i) => { p.style.animationDelay = `${250 + i * 130}ms`; p.classList.add('fx-pop'); }));
}

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  once(all('.sx-sh'), type);
  all('.tl-axis').forEach(grow);
  all('.tl-phone, .tl-wide').forEach((b) => { if (b.querySelector('.tl-pin')) near(b); });
}
document.documentElement.classList.remove('fx-hold');
