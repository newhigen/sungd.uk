// 홈 첫 화면에 쓰는 경력, 학력, 만든 도구. 도구의 본문과 그림은 dev.sungd.uk 에 있다
export type Kind = 'phone' | 'web' | 'term' | 'mac';

export interface Tool {
  slug: string;        // dev.sungd.uk/<slug>/
  name: { ko: string; en: string };
  line: { ko: string; en: string };
  img: string;         // dev.sungd.uk/p/<slug>/<img>
  start: string;       // 2026. 5
  kind: Kind;
}

export const KIND_LABEL: Record<Kind, string> = { phone: 'Android', web: 'Web', term: 'Terminal', mac: 'macOS' };

export const EXPERIENCE = [
  {
    period: { ko: '2026. 11 – 현재', en: 'Nov 2026 – Present' }, duration: null,
    role: 'AI Engineer', org: { ko: 'OncoVisio', en: 'OncoVisio' },
    line: { ko: '첫 AI 엔지니어로 agentic AI 플랫폼과 ML 파이프라인을 만듭니다', en: 'First AI engineer, building an agentic AI platform and ML pipelines' },
  },
  {
    period: { ko: '2022. 3 – 2026. 11', en: 'Mar 2022 – Nov 2026' }, duration: { ko: '4년 9개월', en: '4 yrs 9 mos' },
    role: 'ML Engineer', org: { ko: '뷰노', en: 'VUNO' },
    line: { ko: '흉부 X-ray와 폐 CT 소견 모델을 연구부터 제품 탑재까지 맡았습니다', en: 'Took chest X-ray and lung CT finding models from research to product' },
  },
  {
    period: { ko: '2019. 6 – 2022. 2', en: 'Jun 2019 – Feb 2022' }, duration: { ko: '2년 9개월', en: '2 yrs 9 mos' },
    role: 'Graduate Researcher', org: { ko: 'HVCL @ 고려대', en: 'HVCL @ Korea Univ.' },
    line: { ko: '의사의 라벨링 비용을 줄이는 Interactive segmentation을 연구했습니다', en: "Researched interactive segmentation to cut physicians' labeling cost" },
  },
];

export const EDUCATION = [
  { period: '2020 – 2022', degree: { ko: '컴퓨터과학 석사', en: 'M.E. in Computer Science' }, school: { ko: '고려대학교', en: 'Korea University' } },
  { period: '2015 – 2020', degree: { ko: '컴퓨터공학 학사', en: 'B.S. in Computer Science' }, school: { ko: '울산과학기술원', en: 'UNIST' } },
];

export const TOOLS_TOTAL = 37;
export const NOTES_TOTAL = 12;

export const TOOLS: Tool[] = [
  { slug: 'claude-watch', name: { ko: 'Claude 워치', en: 'Claude Watch' }, line: { ko: '여러 세션 중 지금 나를 기다리는 것을 한 판에', en: 'One board for whichever Claude session is waiting on me' }, img: 'diagram.svg', start: '2026. 5', kind: 'term' },
  { slug: 'now-web', name: { ko: 'Now', en: 'Now' }, line: { ko: '지금 밀 것 하나와 전체 그림을 같은 판에', en: 'The one thing to push now, next to the big picture' }, img: 'diagram.svg', start: '2026. 8', kind: 'web' },
  { slug: 'switchboard', name: { ko: '교환대', en: 'Switchboard' }, line: { ko: '한 문장으로 말하면 그 프로젝트 세션을 찾아 일을 넘긴다', en: 'Say one sentence and it hands the task to the right project session' }, img: 'diagram.svg', start: '2026. 9', kind: 'mac' },
  { slug: 'galaxy-voice-bridge', name: { ko: '갤럭시 음성 브리지', en: 'Galaxy Voice Bridge' }, line: { ko: '갤럭시를 맥의 무선 받아쓰기 마이크로', en: 'A Galaxy phone as a wireless dictation mic for the Mac' }, img: 'diagram.svg', start: '2026. 9', kind: 'phone' },
  { slug: 'server-console', name: { ko: '맥 서버 콘솔', en: 'Mac Server Console' }, line: { ko: '맥에 떠 있는 서버를 전부 보고, 닫아도 되는 것을 고른다', en: 'See every server running on the Mac and pick what can go' }, img: 'main.png', start: '2026. 6', kind: 'web' },
  { slug: 'session-tabs', name: { ko: '세션 탭', en: 'Session Tabs' }, line: { ko: 'Claude Code 세션 하나를 크롬 탭 그룹 하나로', en: 'One Claude Code session, one Chrome tab group' }, img: 'diagram.svg', start: '2026. 9', kind: 'web' },
  { slug: 'pillbox', name: { ko: '약수첩', en: 'Pillbox' }, line: { ko: '복약 체크와 알림을 홈 화면 위젯에', en: 'Medication check-ins and reminders on a home screen widget' }, img: 'widget-dark.png', start: '2026. 9', kind: 'phone' },
  { slug: 'sleep-now', name: { ko: '오늘 당겨 쓰면', en: 'Sleep Now' }, line: { ko: '지금 자면 몇 시에 일어나는지 상태 표시줄에', en: 'When you would wake up if you slept now, in the status bar' }, img: 'app-dark.png', start: '2026. 8', kind: 'phone' },
  { slug: 'wallcal', name: { ko: '한달', en: 'Wallcal' }, line: { ko: '이번 주와 다음 세 주를 한 판에 보는 위젯', en: 'This week and the next three on one widget' }, img: 'app.png', start: '2026. 9', kind: 'phone' },
  { slug: 'traffic-board', name: { ko: '유입 보드', en: 'Traffic Board' }, line: { ko: '사이트 여섯 곳의 방문을 한 판에 모으고 봇을 걷어낸다', en: 'Visits to six sites on one board, with bots filtered out' }, img: 'main.png', start: '2026. 9', kind: 'web' },
  { slug: 'coupons', name: { ko: '쿠폰함', en: 'Coupons' }, line: { ko: '기프티콘을 기한 순으로 세우고, 쓸 수 있는 가게 앞에서 알린다', en: 'Gift coupons sorted by expiry, with a nudge near the store' }, img: 'list-dark.png', start: '2026. 9', kind: 'phone' },
  { slug: 'pack-up', name: { ko: '준비물', en: 'Pack Up' }, line: { ko: '내일 날씨를 보고 챙길 것을 전날 밤에 알린다', en: "Tells you the night before what to pack for tomorrow's weather" }, img: 'main.png', start: '2026. 9', kind: 'phone' },
  { slug: 'whooing-tools', name: { ko: '가계부 자동 기입', en: 'Ledger Autofill' }, line: { ko: '은행 엑셀을 넣으면 복식부기 형식으로 바꿔 준다', en: 'Turns bank exports into double-entry bookkeeping' }, img: 'whooing-tools.png', start: '2026. 5', kind: 'web' },
  { slug: 'career-radar', name: { ko: '커리어 레이더', en: 'Career Radar' }, line: { ko: '여러 회사 공고를 겹쳐 늘 나오는 것을 준비 우선순위로', en: 'Overlays job posts to rank what to prepare first' }, img: 'career-radar.png', start: '2026. 5', kind: 'web' },
  { slug: 'book-analysis', name: { ko: '독서 성향 분석', en: 'Reading Profile' }, line: { ko: '권수 대신 관심이 어느 분야로 옮겨 갔는지를 본다', en: 'Tracks how interests shifted instead of counting books' }, img: 'book-analysis.png', start: '2026. 5', kind: 'web' },
  { slug: 'travel', name: { ko: '여행 계획 대시보드', en: 'Trip Planner' }, line: { ko: '시기와 비용, 동선, 체력을 한 화면에 얹어 갈림길마다 견준다', en: 'Timing, cost, route and stamina on one screen to compare options' }, img: 'travel.png', start: '2026. 5', kind: 'web' },
];

export const NOTES = [
  { slug: 'tablet-dev-with-ngrok', title: '모바일로 로컬 개발 서버 접속하기', date: '2026. 4. 4' },
  { slug: 'claude-code-tips', title: 'Claude Code 사용 팁', date: '2026. 3. 29' },
  { slug: 'claude-subagents', title: 'Subagent', date: '2026. 3. 28' },
  { slug: 'claude-directory-structure', title: '.claude 디렉토리 구조', date: '2026. 3. 28' },
];
