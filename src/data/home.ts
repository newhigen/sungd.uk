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

// 홈의 도구 줄. 자주 쓰는 것은 이름 칩으로, 나머지는 HOME_MORE 에 아이콘만. 갈래는 홈에서만 쓰고 전체 목록의 갈래는 toolGroups.ts 다
export const HOME_ROWS = [
  { name: { ko: '일할 때', en: 'At work' }, tools: ['now-web', 'galaxy-voice-bridge', 'kagong', 'mac-like', 'attendance'] },
  { name: { ko: '일정과 외출', en: 'Schedule' }, tools: ['todo-app', 'wallcal', 'pack-up', 'subway-seat', 'watch-face'] },
  { name: { ko: '책과 기록', en: 'Reading' }, tools: ['memo-agent', 'books', 'listen-study'] },
  { name: { ko: '생활', en: 'Life' }, tools: ['pillbox', 'coupons', 'whooing-tools'] },
];
export const HOME_MORE = ['claude-watch', 'switchboard', 'session-tabs', 'server-console', 'visited-map', 'maccal', 'sleep-now', 'japanese-kana', 'book-hunt', 'traffic-board'];

// ⌘K 찾기에 뜨는 도구와 영문 설명. 홈에 세우는 도구는 여기에도 있어야 한다. 이름, 한국어 설명, 상태는 src/content/tools/<슬러그>.yaml 에서 읽는다
export const HOME_TOOLS = [
  { slug: 'attendance', line: 'Logs work hours from Wi-Fi and location, one bar for each day', short: 'Hours that log themselves' },
  { slug: 'memo-agent', line: 'Thoughts dropped in from phone or watch come back linked to old notes', short: 'Thoughts that return' },
  { slug: 'todo-app', line: 'Tasks and events on one daily timeline, with the phone ringing on its own', short: 'Today on a timeline' },
  { slug: 'visited-map', line: 'Paints places I have been and shows old photos when I pass by again', short: 'Places I went, again' },
  { slug: 'watch-face', line: 'One face with hands over large digits, one where the sun crosses the sky', short: 'Two faces I drew' },
  { slug: 'mac-like', line: 'One Mac shortcut table that Windows, Ubuntu and a tablet all follow', short: 'Mac keys everywhere' },
  { slug: 'listen-study', line: 'Pictures and captions follow the audio, then it returns as a quiz', short: 'Pictures follow along' },
  { slug: 'library-loan', line: 'Pick a book, find it in shelf order, and let the phone track the due date', short: 'Borrow and return' },
  { slug: 'books', line: 'Paper books and four e-book stores, searched on one page', short: 'Every book, one page' },
  { slug: 'japanese-kana', line: 'A phone app for hiragana and katakana with pictures, sound and writing', short: 'One kana set a day' },
  { slug: 'claude-watch', line: 'Tells which open AI session is waiting on me', short: 'Which AI waits on me' },
  { slug: 'now-web', line: "Pick and answer AI sessions and today's to-dos on one screen", short: 'Sessions and to-dos' },
  { slug: 'switchboard', line: 'Type one sentence and it reaches the session doing that work', short: 'Route work by text' },
  { slug: 'session-tabs', line: 'Read and answer terminal AI sessions as chat bubbles', short: 'AI sessions as chat' },
  { slug: 'server-console', line: 'See every server on the Mac and close what is not needed', short: 'Close idle servers' },
  { slug: 'galaxy-voice-bridge', line: 'Speak into the phone and text lands at the computer cursor', short: 'Phone mic for my PC' },
  { slug: 'sleep-now', line: 'When you would wake if you lay down now, on the phone all night', short: 'When would I wake' },
  { slug: 'wallcal', line: 'A home screen calendar that never cuts off at month end', short: 'Three weeks ahead' },
  { slug: 'coupons', line: 'Screenshot a coupon and get a reminder before it expires', short: 'Before they expire' },
  { slug: 'pack-up', line: 'Umbrella or sunscreen in one line, ten days on one screen', short: 'Umbrella today?' },
  { slug: 'pillbox', line: 'Tap the pill case on the home screen and it logs what I took', short: 'Tap to log my pills' },
  { slug: 'subway-seat', line: 'Which train to catch to get a seat on the express', short: 'Trains with a seat' },
  { slug: 'whooing-tools', line: 'Drafts categories from bank exports and asks only the unclear ones', short: 'Ledger from Excel' },
  { slug: 'career-radar', line: 'What one role asks for across many companies, on one page', short: 'What one role needs' },
  { slug: 'traffic-board', line: 'Visits to six sites on one board, minus me and the bots', short: 'Who visits my sites' },
  { slug: 'book-analysis', line: 'How my reading moved between fields over the years', short: 'Where reading went' },
  { slug: 'travel', line: 'Timing, cost, route and stamina on one screen', short: 'Weigh trip options' },
  { slug: 'kagong', line: 'Makes your music sound like it plays from café speakers', short: 'Music as if in a café' },
  { slug: 'maccal', line: 'A large week-by-week calendar that never breaks at month end', short: 'Big weekly calendar' },
  { slug: 'pause-on-mic', line: 'Music stops when I start talking and resumes when I finish', short: 'Pause music to talk' },
  { slug: 'book-hunt', line: 'Compares libraries, stores and e-books for one title', short: 'Where to get a book' },
];

// 소개의 링크 아이콘. 이력서도 같이 쓴다
export const LINKS = [
  { n: 'GitHub', u: 'https://github.com/newhigen', d: 'M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3' },
  { n: 'LinkedIn', u: 'https://linkedin.com/in/sungdukcho', d: 'M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z' },
  { n: 'Google Scholar', u: 'https://scholar.google.com/citations?user=ivMQozwAAAAJ', d: 'M12 24a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm0-24L0 9.5l4.84 3.94A8 8 0 0 1 12 9a8 8 0 0 1 7.16 4.44L24 9.5z' },
];
