// 홈 맨 아래 「커밋 잔디와 읽은 책」. 빌드 때 GitHub 공개 페이지와 writing 저장소의 독서 기록을 읽는다.
// 못 읽으면 지난 배포가 남긴 /shelf.json 을 쓴다.
export interface Book { t: string; y: number; m: number; p: number; c: string }
type Day = [string, number, number?];   // 날짜, 진하기, 컨트리뷰션 수
export interface Shelf { total: number; books: Book[]; days: Day[]; by?: [string, number][] }   // by 는 계정마다 1년 개수

const get = async (url: string) => {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.text();
};
const RAW = 'https://raw.githubusercontent.com/newhigen/writing.sungd.uk/main/src/data/';

async function books() {
  const [csv, json] = await Promise.all([get(`${RAW}books.csv`), get(`${RAW}book-colors.json`)]);
  const color: Record<string, string> = JSON.parse(json);
  // 같은 달에서는 늦게 읽은 책이 위에 적혀 있어 뒤집어 읽은 순서로 세운다
  const all = csv.trim().split(/\r?\n/).slice(1).map((l) => l.split(',').map((x) => x.replace(/^"|"$/g, '').trim()))
    .map(([ko, en, y, m, p]): Book => ({ t: ko || en, y: +y, m: +m, p: +p || 250, c: color[ko || en] ?? '#6b82a8' }))
    .filter((b) => b.t && b.y && b.m).reverse().sort((a, b) => a.y - b.y || a.m - b.m);
  if (!all.length) throw new Error('독서 기록이 비었다');
  return { total: all.length, books: all.filter((b) => b.y > all.at(-1)!.y - 3) };
}

async function account(name: string) {
  const html = await get(`https://github.com/users/${name}/contributions`);
  // 개수는 칸마다 딸린 말풍선에만 있다. 「326 contributions on December 12th.」, 없는 날은 No
  const count = Object.fromEntries([...html.matchAll(/<tool-tip[^>]*? for="([^"]+)"[^>]*>\s*([\d,]+|No) contribution/g)].map((x) => [x[1], +x[2].replaceAll(',', '') || 0]));
  const l = [...html.matchAll(/data-date="(\d{4}-\d\d-\d\d)" id="([^"]+)"/g)].map((x) => [x[1], count[x[2]]] as const);
  // 개수를 하나라도 못 읽으면 합이 틀리니 지난 배포 값을 쓴다
  if (l.length < 300 || l.some((x) => x[1] === undefined)) throw new Error(`${name} 의 커밋 잔디를 못 읽었다`);
  return new Map(l);
}
// 두 계정을 날마다 더한다. 진하기는 GitHub 처럼 가장 많은 날을 넷으로 나눈 것이다
async function days(): Promise<Pick<Shelf, 'days' | 'by'>> {
  const names = ['newhigen', 'sungdukcho'], all = await Promise.all(names.map(account));
  const sum = [...all[0].keys()].sort().map((d) => [d, all.reduce((a, m) => a + (m.get(d) ?? 0), 0)] as const);
  const max = Math.max(1, ...sum.map((x) => x[1]));
  return { days: sum.map(([d, n]): Day => [d, Math.ceil((n / max) * 4), n]), by: names.map((n, i) => [n, [...all[i].values()].reduce((a, x) => a + x, 0)]) };
}

async function load(): Promise<Shelf | null> {
  const [b, d] = await Promise.allSettled([books(), days()]);
  if (b.status === 'fulfilled' && d.status === 'fulfilled') return { ...b.value, ...d.value };
  try {
    const old: Shelf = JSON.parse(await get('https://sungd.uk/shelf.json'));
    return { ...old, ...(b.status === 'fulfilled' && b.value), ...(d.status === 'fulfilled' && d.value) };
  } catch {
    return null;
  }
}
// 소개 페이지의 표지. 가장 최근에 읽은 책부터. 표지 주소를 못 읽으면 빈 목록이다
export async function covers(n: number) {
  const s = await shelf();
  try {
    const url: Record<string, string> = JSON.parse(await get(`${RAW}book-covers.json`));
    return (s?.books ?? []).toReversed().filter((b) => url[b.t]).slice(0, n).map((b) => ({ t: b.t, src: url[b.t].replace('/cover500/', '/cover200/') }));
  } catch {
    return [];
  }
}
let once: Promise<Shelf | null> | undefined;
export const shelf = () => (once ??= load());
