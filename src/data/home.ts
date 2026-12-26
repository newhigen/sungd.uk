// 홈 첫 화면에 쓰는 경력, 학력, 고른 도구. logo 는 public/orgs/<logo>.png
type T = { ko: string; en: string };

export const EXPERIENCE = [
  {
    from: '2026-11', to: null, logo: null, period: { ko: '2026. 11 – 현재', en: 'Nov 2026 – Present' }, duration: null,
    role: 'AI Engineer', org: { ko: 'OncoVisio', en: 'OncoVisio' },
    line: { ko: '첫 AI 엔지니어로 agentic AI 플랫폼과 ML 파이프라인을 만듭니다', en: 'First AI engineer, building an agentic AI platform and ML pipelines' },
  },
  {
    from: '2022-03', to: '2026-11', logo: 'vuno', period: { ko: '2022. 3 – 2026. 11', en: 'Mar 2022 – Nov 2026' }, duration: { ko: '4년 9개월', en: '4 yrs 9 mos' },
    role: 'ML Engineer', org: { ko: '뷰노', en: 'VUNO' },
    line: { ko: '흉부 X-ray와 폐 CT 소견 모델을 연구부터 제품 탑재까지 맡았습니다', en: 'Took chest X-ray and lung CT finding models from research to product' },
  },
  {
    from: '2019-06', to: '2022-02', logo: 'korea', period: { ko: '2019. 6 – 2022. 2', en: 'Jun 2019 – Feb 2022' }, duration: { ko: '2년 9개월', en: '2 yrs 9 mos' },
    role: 'Graduate Researcher', org: { ko: '고성능비주얼컴퓨팅 연구실', en: 'High-performance Visual Computing Lab' },
    line: { ko: '의사의 라벨링 비용을 줄이는 Interactive segmentation을 연구했습니다', en: "Researched interactive segmentation to cut physicians' labeling cost" },
  },
];

export const EDUCATION = [
  { period: '2020 – 2022', logo: 'korea', degree: { ko: '컴퓨터과학 석사', en: 'M.E. in Computer Science' }, school: { ko: '고려대학교', en: 'Korea University' } },
  { period: '2015 – 2020', logo: 'unist', degree: { ko: '컴퓨터공학 학사', en: 'B.S. in Computer Science' }, school: { ko: '울산과학기술원', en: 'UNIST' } },
];

// 홈에 세울 도구. 한국어 이름과 설명, 갈래, 상태는 src/content/tools/<슬러그>.yaml 에서 읽는다. 여기는 순서와 영문만
export const HOME_TOOLS = [
  { slug: 'claude-watch', name: 'Claude Watch', line: 'Tells which open AI session is waiting on me', short: 'Which AI waits on me' },
  { slug: 'now-web', name: 'Now', line: "Pick and answer AI sessions and today's to-dos on one screen", short: 'Sessions and to-dos' },
  { slug: 'switchboard', name: 'Switchboard', line: 'Type one sentence and it reaches the session doing that work', short: 'Route work by text' },
  { slug: 'session-tabs', name: 'Now Chat', line: 'Read and answer terminal AI sessions as chat bubbles', short: 'AI sessions as chat' },
  { slug: 'server-console', name: 'Mac Server Console', line: 'See every server on the Mac and close what is not needed', short: 'Close idle servers' },
  { slug: 'galaxy-voice-bridge', name: 'Galaxy Voice Bridge', line: 'Speak into the phone and text lands at the computer cursor', short: 'Phone mic for my PC' },
  { slug: 'sleep-now', name: 'Sleep Now', line: 'When you would wake if you lay down now, on the phone all night', short: 'When would I wake' },
  { slug: 'wallcal', name: 'Wallcal', line: 'A home screen calendar that never cuts off at month end', short: 'Three weeks ahead' },
  { slug: 'coupons', name: 'Coupons', line: 'Screenshot a coupon and get a reminder before it expires', short: 'Before they expire' },
  { slug: 'pack-up', name: 'Pack Up', line: 'Umbrella or sunscreen in one line, ten days on one screen', short: 'Umbrella today?' },
  { slug: 'whooing-tools', name: 'Ledger Autofill', line: 'Drafts categories from bank exports and asks only the unclear ones', short: 'Ledger from Excel' },
  { slug: 'career-radar', name: 'Career Radar', line: 'What one role asks for across many companies, on one page', short: 'What one role needs' },
  { slug: 'traffic-board', name: 'Traffic Board', line: 'Visits to six sites on one board, minus me and the bots', short: 'Who visits my sites' },
  { slug: 'book-analysis', name: 'Reading Profile', line: 'How my reading moved between fields over the years', short: 'Where reading went' },
  { slug: 'travel', name: 'Trip Planner', line: 'Timing, cost, route and stamina on one screen', short: 'Weigh trip options' },
  { slug: 'kagong', name: 'Kagong', line: 'Makes your music sound like it plays from café speakers', short: 'Music as if in a café' },
  { slug: 'maccal', name: 'Mac Calendar', line: 'A large week-by-week calendar that never breaks at month end', short: 'Big weekly calendar' },
  { slug: 'pause-on-mic', name: 'Pause on Mic', line: 'Music stops when I start talking and resumes when I finish', short: 'Pause music to talk' },
  { slug: 'book-hunt', name: 'Book Hunt', line: 'Compares libraries, stores and e-books for one title', short: 'Where to get a book' },
];
