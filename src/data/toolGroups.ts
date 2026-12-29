// 도구 목록의 갈래. 홈의 갈래는 home.ts 의 HOME_ROWS 다. 무엇에 쓰는지로 나눈다. 순서가 곧 화면 순서다
export const GROUPS = [
  { id: 'session', name: { ko: '세션 관리', en: 'Sessions' }, sub: { ko: '켜 둔 AI 세션을 고르고 답하고 치우는 것', en: 'Pick, answer and close open AI sessions' } },
  { id: 'ai', name: { ko: 'AI 활용', en: 'Using AI' }, sub: { ko: 'AI를 더 잘 쓰려고 만든 것', en: 'Made to get more out of AI' } },
  { id: 'sound', name: { ko: '소리', en: 'Sound' }, sub: { ko: '받아쓰기와 음악', en: 'Dictation and music' } },
  { id: 'day', name: { ko: '일정과 외출', en: 'Schedule and outings' }, sub: { ko: '나가기 전에 보는 것', en: 'Checked before I leave' } },
  { id: 'health', name: { ko: '건강', en: 'Health' }, sub: { ko: '자고 먹고 움직이는 것', en: 'Sleep, meals and movement' } },
  { id: 'device', name: { ko: '기기', en: 'Devices' }, sub: { ko: '컴퓨터와 시계를 손에 맞춘 것', en: 'Computers and a watch, set up my way' } },
  { id: 'game', name: { ko: '게임', en: 'Games' }, sub: { ko: '옆에 켜 두고 하는 것', en: 'Kept open beside the game' } },
  { id: 'reading', name: { ko: '책과 글', en: 'Books and writing' }, sub: { ko: '읽고 쓰는 데 쓰는 것', en: 'For reading and writing' } },
  { id: 'money', name: { ko: '돈과 결정', en: 'Money and decisions' }, sub: { ko: '쓰고 고를 때 보는 것', en: 'Checked before I spend or choose' } },
  { id: 'career', name: { ko: '커리어', en: 'Career' }, sub: { ko: '채용 시장을 보는 것', en: 'Watching the job market' } },
] as const;

// 목록 맨 위에 작은 앱 화면과 함께 서는 대표 여섯. 데모가 있는 도구만 된다
export const TOP = ['pack-up', 'subway-seat', 'galaxy-voice-bridge', 'todo-app', 'listen-study', 'attendance'];
