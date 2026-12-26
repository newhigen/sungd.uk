// 홈 첫 화면 오른쪽 「최근 한 일」. 빌드 때 공개 저장소마다 최근 커밋 둘을 읽는다(배포는 매일 아침 다시 돈다).
// 못 읽으면 FALLBACK 을 쓴다.
import { english } from './log-en';

const REPOS: [string, string][] = [
  ['sungd.uk', 'sungd.uk'], ['ai.sungd.uk', 'ai'], ['writing.sungd.uk', 'writing'],
];
// 새로 생긴 것(feat)과 접두어 없는 커밋만 보인다. 의존성, 검사, 고침 같은 안쪽 일은 뺀다
const KEEP = (m: string) => /^feat(\(.+?\))?!?:/.test(m) || (!/^\w+(\(.+?\))?!?:/.test(m) && !/^Merge /.test(m));

export interface Entry { date: string; title: string; site: string; url: string; second?: boolean }

const FALLBACK: Entry[] = [
  { date: '12-25', title: '소식 자동 판단 비용을 절반으로 줄인다', site: 'ai', url: 'https://ai.sungd.uk/' },
  { date: '12-25', title: '12월에 읽은 『어떤 물질의 사랑』을 독서 기록에 더한다', site: 'writing', url: 'https://writing.sungd.uk/' },
  { date: '12-25', title: '첫 화면을 왼쪽 소개와 오른쪽 터미널로 다시 짠다', site: 'sungd.uk', url: 'https://sungd.uk/' },
];

// 영문은 영어 제목이 있는 커밋만 보인다
export async function recent(en = false): Promise<Entry[]> {
  const token = process.env.GITHUB_TOKEN;
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const all: (Entry & { t: number })[] = [];
  await Promise.all(REPOS.map(async ([repo, site]) => {
    try {
      const r = await fetch(`https://api.github.com/repos/newhigen/${repo}/commits?per_page=100`, { headers });
      if (!r.ok) return;
      for (const c of await r.json()) {
        const msg: string = c.commit.message.split('\n')[0];
        if (!KEEP(msg)) continue;
        const t = Date.parse(c.commit.author.date);
        const ko = msg.replace(/^\w+(\(.+?\))?!?:\s*/, '').replace(/\s*\(#\d+\)$/, '');
        const title = en ? english(ko, c.commit.message) : ko;
        if (!title) continue;
        all.push({ t, date: new Date(t + 9 * 3600e3).toISOString().slice(5, 10), title, site, url: `https://${repo}/` });
      }
    } catch {
      // 네트워크가 없으면 이 저장소만 건너뛴다
    }
  }));
  if (!all.length) return FALLBACK.flatMap((e) => { const title = en ? english(e.title, '') : e.title; return title ? [{ ...e, title }] : []; });
  const seen = new Set<string>();
  const news = all.sort((a, b) => b.t - a.t).filter((e) => !seen.has(e.title) && seen.add(e.title));
  return [...new Set(news.map((e) => e.site))]
    .flatMap((s) => news.filter((e) => e.site === s).slice(0, 2).map(({ t, ...e }, i) => ({ ...e, second: i > 0 })));
}
