// 홈 첫 화면에 쓰는 경력, 학력, 만든 도구, 노트. 도구의 본문은 dev.sungd.uk 에 있다
// logo 는 public/orgs/<logo>.png
type T = { ko: string; en: string };
export type Plat = 'android' | 'chrome' | 'apple' | 'python' | 'claude' | 'term' | 'web';

export interface Tool {
  slug: string;        // dev.sungd.uk/<slug>/
  name: T;
  line: T;
  icon: string;        // 앱 아이콘(dev.sungd.uk/p/<slug>/icon.png) 이 있으면 'app', 없으면 이모지
  plat: Plat[];
}

export const PLAT_LABEL: Record<Plat, string> = {
  android: 'Android', chrome: 'Chrome', apple: 'macOS', python: 'Python', claude: 'Claude', term: 'Terminal', web: 'Web',
};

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

export const TOOLS_TOTAL = 37;
export const NOTES_TOTAL = 12;

const tool = (slug: string, ko: string, en: string, lko: string, len: string, icon: string, plat: Plat[]): Tool =>
  ({ slug, name: { ko, en }, line: { ko: lko, en: len }, icon, plat });

export const TOOL_GROUPS: { name: T; sub: T; tools: Tool[] }[] = [
  {
    name: { ko: 'Claude Code 곁에서', en: 'Beside Claude Code' },
    sub: { ko: '세션 여럿을 돌리며 생긴 불편을 고친 도구', en: 'Fixes for friction from running many sessions' },
    tools: [
      tool('claude-watch', 'Claude 워치', 'Claude Watch', '여러 세션 중 지금 나를 기다리는 것을 한 판에', 'One board for whichever session is waiting on me', '⏳', ['term', 'claude']),
      tool('now-web', 'Now', 'Now', '지금 밀 것 하나와 전체 그림을 같은 판에', 'The one thing to push now, next to the big picture', '📌', ['web']),
      tool('switchboard', '교환대', 'Switchboard', '한 문장으로 말하면 그 프로젝트 세션을 찾아 일을 넘긴다', 'Say one sentence and it hands the task to the right session', '☎️', ['apple', 'web']),
      tool('session-tabs', '세션 탭', 'Session Tabs', 'Claude Code 세션 하나를 크롬 탭 그룹 하나로', 'One Claude Code session, one Chrome tab group', '🗂️', ['chrome', 'apple']),
      tool('server-console', '맥 서버 콘솔', 'Mac Server Console', '맥에 떠 있는 서버를 전부 보고, 닫아도 되는 것을 고른다', 'See every server on the Mac and pick what can go', '🖥️', ['web']),
      tool('galaxy-voice-bridge', '갤럭시 음성 브리지', 'Galaxy Voice Bridge', '갤럭시를 맥의 무선 받아쓰기 마이크로', 'A Galaxy phone as a wireless dictation mic for the Mac', '🎙️', ['android', 'apple']),
    ],
  },
  {
    name: { ko: '폰 홈 화면', en: 'Phone home screen' },
    sub: { ko: '갤럭시에서 날마다 보는 위젯과 앱', en: 'Widgets and apps I look at daily on a Galaxy' },
    tools: [
      tool('sleep-now', '오늘 당겨 쓰면', 'Sleep Now', '지금 자면 몇 시에 일어나는지 상태 표시줄에', 'When you would wake if you slept now, in the status bar', 'app', ['android']),
      tool('wallcal', '한달', 'Wallcal', '이번 주와 다음 세 주를 한 판에 보는 위젯', 'This week and the next three on one widget', 'app', ['android']),
      tool('coupons', '쿠폰함', 'Coupons', '기프티콘을 기한 순으로 세우고, 쓸 수 있는 가게 앞에서 알린다', 'Gift coupons by expiry, with a nudge near the store', 'app', ['android']),
      tool('pack-up', '준비물', 'Pack Up', '내일 날씨를 보고 챙길 것을 전날 밤에 알린다', "What to pack for tomorrow's weather, the night before", 'app', ['android']),
    ],
  },
  {
    name: { ko: '돈과 기록', en: 'Money and records' },
    sub: { ko: '정산, 구직, 독서, 여행을 숫자로 본 것', en: 'Bookkeeping, job hunting, reading and travel in numbers' },
    tools: [
      tool('whooing-tools', '가계부 자동 기입', 'Ledger Autofill', '은행 엑셀을 넣으면 복식부기 형식으로 바꿔 준다', 'Turns bank exports into double-entry bookkeeping', '🧾', ['python']),
      tool('career-radar', '커리어 레이더', 'Career Radar', '여러 회사 공고를 겹쳐 늘 나오는 것을 준비 우선순위로', 'Overlays job posts to rank what to prepare first', '🎯', ['claude', 'web']),
      tool('traffic-board', '유입 보드', 'Traffic Board', '사이트 여섯 곳의 방문을 한 판에 모으고 봇을 걷어낸다', 'Visits to six sites on one board, bots filtered out', '📈', ['web']),
      tool('book-analysis', '독서 성향 분석', 'Reading Profile', '권수 대신 관심이 어느 분야로 옮겨 갔는지를 본다', 'Tracks how interests shifted instead of counting books', '📚', ['python']),
      tool('travel', '여행 계획 대시보드', 'Trip Planner', '시기와 비용, 동선, 체력을 한 화면에 얹어 갈림길마다 견준다', 'Timing, cost, route and stamina on one screen', '🧳', ['web']),
    ],
  },
];

export const NOTES = [
  { slug: 'tablet-dev-with-ngrok', title: '모바일로 로컬 개발 서버 접속하기', date: '2026. 4. 4' },
  { slug: 'claude-code-tips', title: 'Claude Code 사용 팁', date: '2026. 3. 29' },
  { slug: 'claude-subagents', title: 'Subagent', date: '2026. 3. 28' },
  { slug: 'claude-directory-structure', title: '.claude 디렉토리 구조', date: '2026. 3. 28' },
];
