// 홈 맨 아래 「커밋 잔디와 읽은 책」. 빌드 때 GitHub 공개 페이지와 writing 저장소의 독서 기록을 읽는다.
// 못 읽으면 지난 배포가 남긴 /shelf.json 을 쓴다.
export interface Book { t: string; y: number; m: number; p: number; c: string }
export interface Shelf { total: number; books: Book[]; days: [string, number, number?][] }   // 날짜, 진하기, 컨트리뷰션 수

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

async function days() {
  const html = await get('https://github.com/users/newhigen/contributions');
  // 개수는 칸마다 딸린 말풍선에만 있다. 「326 contributions on December 12th.」, 없는 날은 No
  const count = Object.fromEntries([...html.matchAll(/<tool-tip[^>]*? for="([^"]+)"[^>]*>\s*([\d,]+|No) contribution/g)].map((x) => [x[1], +x[2].replace(',', '') || 0]));
  const l = [...html.matchAll(/data-date="(\d{4}-\d\d-\d\d)" id="([^"]+)" data-level="(\d)"/g)].map((x): [string, number, number?] => [x[1], +x[3], count[x[2]]]);
  if (l.length < 300) throw new Error('커밋 잔디를 못 읽었다');
  return l.sort((a, b) => (a[0] < b[0] ? -1 : 1));
}

async function load(): Promise<Shelf | null> {
  const [b, d] = await Promise.allSettled([books(), days()]);
  if (b.status === 'fulfilled' && d.status === 'fulfilled') return { ...b.value, days: d.value };
  try {
    const old: Shelf = JSON.parse(await get('https://sungd.uk/shelf.json'));
    return { ...old, ...(b.status === 'fulfilled' && b.value), ...(d.status === 'fulfilled' && { days: d.value }) };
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
