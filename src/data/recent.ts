// 홈 첫 화면 오른쪽 「최근 한 일」. 빌드 때 공개 저장소의 최근 커밋을 읽는다(배포는 매일 아침 다시 돈다).
// 못 읽으면 FALLBACK 을 쓴다.
const REPOS: [string, string][] = [
  ['sungd.uk', 'sungd.uk'], ['dev.sungd.uk', 'dev'], ['ai.sungd.uk', 'ai'], ['writing.sungd.uk', 'writing'], ['books.sungd.uk', 'books'],
];
// 새로 생긴 것(feat)과 접두어 없는 커밋만 보인다. 의존성, 검사, 고침 같은 안쪽 일은 뺀다
const KEEP = (m: string) => /^feat(\(.+?\))?!?:/.test(m) || (!/^\w+(\(.+?\))?!?:/.test(m) && !/^Merge /.test(m));
const PER_SITE = 2;

export interface Entry { date: string; title: string; site: string; url: string }

const FALLBACK: Entry[] = [
  { date: '12-25', title: '소식 자동 판단 비용을 절반으로 줄인다', site: 'ai', url: 'https://ai.sungd.uk/' },
  { date: '12-25', title: '12월에 읽은 『어떤 물질의 사랑』을 독서 기록에 더한다', site: 'writing', url: 'https://writing.sungd.uk/' },
  { date: '12-25', title: '첫 화면을 왼쪽 소개와 오른쪽 터미널로 다시 짠다', site: 'sungd.uk', url: 'https://sungd.uk/' },
  { date: '12-17', title: '같은 달에 읽은 책을 읽은 순서대로 세운다', site: 'writing', url: 'https://writing.sungd.uk/' },
  { date: '12-12', title: '카공을 들어 보고 써 볼 수 있는 소개 페이지를 연다', site: 'dev', url: 'https://dev.sungd.uk/' },
  { date: '12-10', title: '폰에서 경력 설명 줄을 들여써 항목을 묶음', site: 'sungd.uk', url: 'https://sungd.uk/' },
];

export async function recent(n = 6): Promise<Entry[]> {
  const token = process.env.GITHUB_TOKEN;
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const all: (Entry & { t: number })[] = [];
  await Promise.all(REPOS.map(async ([repo, site]) => {
    try {
      const r = await fetch(`https://api.github.com/repos/newhigen/${repo}/commits?per_page=30`, { headers });
      if (!r.ok) return;
      for (const c of await r.json()) {
        const msg: string = c.commit.message.split('\n')[0];
        if (!KEEP(msg)) continue;
        const t = Date.parse(c.commit.author.date);
        const title = msg.replace(/^\w+(\(.+?\))?!?:\s*/, '').replace(/\s*\(#\d+\)$/, '');
        all.push({ t, date: new Date(t + 9 * 3600e3).toISOString().slice(5, 10), title, site, url: `https://${repo}/` });
      }
    } catch {
      // 네트워크가 없으면 이 저장소만 건너뛴다
    }
  }));
  if (!all.length) return FALLBACK;
  const seen = new Set<string>();
  const per: Record<string, number> = {};
  return all.sort((a, b) => b.t - a.t)
    .filter((e) => !seen.has(e.title) && seen.add(e.title))
    .filter((e) => (per[e.site] = (per[e.site] || 0) + 1) <= PER_SITE)
    .slice(0, n)
    .map(({ t, ...e }) => e);
}
