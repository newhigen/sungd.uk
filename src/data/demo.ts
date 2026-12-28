// 앱 데모(/demo)의 앱 목록. 열쇠는 도구 슬러그와 같다(kagong-ext 만 카공의 크롬 확장).
// 값은 이름, 한 줄, 기기(p 폰, t 태블릿, w 시계, c PC). 순서가 곧 화면 순서다.
export const APPS: Record<string, [string, string, 'p' | 't' | 'w' | 'c']> = {
  'pack-up': ['준비물', '우산을 챙길지 한마디로', 'p'],
  'subway-seat': ['지하철 착석', '앉아 갈 차 고르기', 'p'],
  'todo-app': ['할 일', '하루 시간표와 알림', 'p'],
  coupons: ['쿠폰함', '캡처를 넣으면 기한을 챙긴다', 'p'],
  attendance: ['출퇴근', '저절로 적히는 출퇴근', 'p'],
  pillbox: ['건강관리', '먹은 것을 눌러 기록', 'p'],
  'sleep-now': ['오늘 당겨 쓰면', '지금 자면 몇 시 기상', 'p'],
  kagong: ['카공', '내 음악을 카페 소리로', 'p'],
  'visited-map': ['가 본 곳', '갔던 곳에서 옛 사진', 'p'],
  'memo-agent': ['생각 비서', '던진 생각을 옛 메모와', 'p'],
  'listen-study': ['듣기 공부', '말에 맞춰 넘어가는 그림', 'p'],
  'japanese-kana': ['가나 2주', '하루 한 묶음 가나 떼기', 'p'],
  wallcal: ['한달', '홈 화면에 다섯 주', 'p'],
  hallboard: ['현관판', '나가기 전에 볼 것', 't'],
  'watch-workout': ['워치 운동', '세트와 쉬는 시간', 'w'],
  'watch-face': ['워치 페이스', '해와 비가 도는 하늘', 'w'],
  'witcher3-guide': ['위쳐 3 길잡이', '게임 옆에 켜 두는 판', 't'],
  'now-web': ['Now', 'AI 세션 지도와 대화창', 'c'],
  'claude-code-tracking': ['오늘 뭐 써볼까', 'AI 모델 점수와 비용', 'c'],
  books: ['내 책장', '흩어진 책을 한 장에', 'c'],
  'blog-operation': ['블로그', '책과 생각', 'c'],
  'book-hunt': ['이 책, 어디서', '도서관부터 새 책까지', 'c'],
  'whooing-tools': ['가계부 자동 기입', '헷갈리는 거래만 묻기', 'c'],
  'traffic-board': ['유입 보드', '내 사이트에 온 사람', 'c'],
  'server-console': ['맥 서버 콘솔', '떠 있는 서버 닫기', 'c'],
  'reader-view': ['읽기 모드', '본문만 남겨 읽기', 'c'],
  'reading-assistant': ['리딩 어시스턴트', '핵심 문장에 밑줄', 'c'],
  'kagong-ext': ['카공 확장', '듣던 음악을 카페 소리로', 'c'],
  maccal: ['맥 달력', '주 단위 큰 달력', 'c'],
  switchboard: ['교환대', '한 문장으로 세션 찾기', 'c'],
  'galaxy-voice-bridge': ['음성 브리지', '폰에 말하면 PC에 글', 'c'],
  'claude-watch': ['Claude 워치', '나를 기다리는 세션', 'c'],
  'mac-like': ['맥처럼 쓰기', '윈도우 키를 맥처럼', 'c'],
};

// PC 앱이 뜨는 자리. web 은 브라우저 탭과 주소, ext 는 확장이 얹힌 웹 글의 탭 제목, app 은 따로 뜨는 창.
// 주소가 *.sungd.uk 면 공개 사이트를 그대로 띄운다
export const DESK: Record<string, ['web' | 'ext' | 'app', string]> = {
  'now-web': ['web', 'now'],
  'claude-code-tracking': ['web', 'ai.sungd.uk'],
  books: ['web', 'books.sungd.uk'],
  'blog-operation': ['web', 'writing.sungd.uk'],
  'book-hunt': ['web', 'book-hunt'],
  'whooing-tools': ['web', 'money'],
  'traffic-board': ['web', 'traffic'],
  'server-console': ['web', 'servers'],
  'reader-view': ['ext', '밀물과 썰물은 왜'],
  'reading-assistant': ['ext', '읽던 글'],
  'kagong-ext': ['ext', '내 음악 사이트'],
  maccal: ['app', ''],
  switchboard: ['app', ''],
  'galaxy-voice-bridge': ['app', ''],
  'claude-watch': ['app', ''],
  'mac-like': ['app', ''],
};

// 다른 도구의 데모 안에 들어 있는 도구. 대화창은 Now 를 열고 대화를 하나 띄운다
export const INSIDE: Record<string, string> = { 'session-tabs': 'now-web' };

// 도구 글 위에 앱 하나만 띄울 때의 크기와 주소. 한달은 홈 화면에 사는 위젯이라 없다(/demo 로 간다)
export interface Single { dev: 'p' | 't' | 'w' | 'c'; w: number; h: number; src: string; thumb: string; chat?: '' ; back?: boolean }
const BOX: Record<string, [number, number]> = {
  'now-web': [1373, 803],
  maccal: [1080, 678],
  switchboard: [780, 522],
  'galaxy-voice-bridge': [500, 302],
  'claude-watch': [860, 626],
  'mac-like': [1000, 686],
};
const WATCH: Record<string, string> = { 'watch-face': 'w-face', 'watch-workout': 'w-watch-workout' };
export function single(slug: string): Single | undefined {
  const k = INSIDE[slug] || slug;
  if (!APPS[k] || k === 'wallcal') return;
  const dev = APPS[k][2];
  const [w, h] = BOX[k] || { p: [360, 748], w: [432, 432], t: [1480, 924], c: [1204, 704] }[dev];
  const site = DESK[k]?.[1].endsWith('.sungd.uk');
  return {
    dev, w, h,
    src: site ? `https://${DESK[k][1]}/` : `/demo/apps/${WATCH[k] || k}.html`,
    thumb: `/demo/t/${k}.webp`,
    chat: slug === 'session-tabs' ? '' : undefined,
    back: k === 'watch-workout',
  };
}

const keys = Object.keys(APPS);
export const GROUPS = [
  { cmd: 'phone', name: '폰', apps: keys.filter((k) => APPS[k][2] === 'p') },
  { cmd: 'watch tablet', name: '시계와 태블릿', apps: keys.filter((k) => 'wt'.includes(APPS[k][2])) },
  { cmd: 'web', name: 'PC 웹앱', apps: keys.filter((k) => DESK[k]?.[0] === 'web') },
  { cmd: 'extension', name: '크롬 확장', apps: keys.filter((k) => DESK[k]?.[0] === 'ext') },
  { cmd: 'desktop', name: 'PC 앱', apps: keys.filter((k) => DESK[k]?.[0] === 'app') },
];
