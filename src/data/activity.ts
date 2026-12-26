// 활동(/activity/, /activity/en/). 한국어와 영문을 나란히 두고 같이 고친다. 최근 것을 위에 둔다
type T = { ko: string; en: string };
const T = (ko: string, en: string): T => ({ ko, en });
const ONLINE = T('온라인', 'Online');

// 해마다 간 학회는 visits 에 더한다. 칩은 가장 최근 것으로 이어진다
export const CONFERENCES = [
  { short: 'KCR', name: T('대한영상의학회', 'Korean Congress of Radiology'), visits: [
    { date: '2026-09', place: T('고양', 'Goyang'), url: 'https://2026.kcr4u.org/' },
    { date: '2025-09', place: T('서울', 'Seoul'), url: 'https://2025.kcr4u.org/' },
    { date: '2024-10', place: T('서울', 'Seoul'), url: 'https://2024.kcr4u.org/' },
    { date: '2023-09', place: T('서울', 'Seoul'), url: 'https://2023.kcr4u.org/' },
  ] },
  { short: 'ECR', name: T('유럽영상의학회', 'European Congress of Radiology'), visits: [{ date: '2026-03', place: T('비엔나', 'Vienna'), url: 'https://www.myesr.org/congress/' }] },
  { short: 'RSNA', name: T('북미영상의학회', 'Radiological Society of North America'), visits: [{ date: '2023-11', place: T('시카고', 'Chicago'), url: 'https://www.rsna.org/annual-meeting' }] },
  { short: 'KSSR', name: T('대한영상의학회 춘계심포지엄', 'Korean Spring Symposium of Radiology'), visits: [{ date: '2022-06', place: T('부산', 'Busan'), url: 'https://www.kssr.kr/' }] },
  { short: 'ISBI', name: T('IEEE 국제생체의학영상심포지엄', 'IEEE International Symposium on Biomedical Imaging'), visits: [{ date: '2021-04', place: ONLINE, url: 'https://biomedicalimaging.org/2021/' }] },
  { short: 'KOSOMBE', name: T('대한의용생체공학회', 'Korean Society of Medical and Biological Engineering'), visits: [{ date: '2020-11', place: ONLINE, url: 'https://kosombe.or.kr/' }] },
];

// url 이 null 이면 온라인 웨비나. 옅은 칩으로 보인다
export const EVENTS = [
  { date: '2026-09', name: T('2026 당근 Builder Meetup', '2026 Daangn Builder Meetup'), url: 'https://ticketa.co/event/x0u2znh1' },
  { date: '2026-09', name: T('Weights & Biases 서울 밋업 #12', 'Weights & Biases Seoul Meetup #12'), url: 'https://wandb.ai/site/resources/events/seoul-meetup-12/' },
  { date: '2026-06', name: T('토스 웨비나: AI 시대, 기술 조직에서 더 넓은 문제를 풀고 싶다면', 'Toss Webinar: Solving Broader Problems in Tech Organizations in the AI Era'), url: null },
  { date: '2026-05', name: T('토스 AI 웨비나: Data Engineer와 Data Analytics Engineer', 'Toss AI Webinar: Data Engineers and Data Analytics Engineers'), url: null },
  { date: '2026-05', name: T('원티드 하이파이브 2026', 'Wanted HighFive 2026'), url: 'https://event.wanted.co.kr/highfive/2026' },
  { date: '2026-04', name: T('토스 모닥불: 토스 FE는 AI를 이렇게 씁니다', 'Toss Modakbul: How Toss Frontend Uses AI'), url: null },
];

// 원본은 resume-studio/master/certifications.yaml
export const COURSES = [
  { date: '2026-03', by: 'Anthropic', name: 'Introduction to subagents', url: 'https://verify.skilljar.com/c/aducvhf6396h' },
  { date: '2026-03', by: 'Anthropic', name: 'Introduction to agent skills', url: 'https://verify.skilljar.com/c/fiqyk3xkq64r' },
  { date: '2025-12', by: 'Anthropic', name: 'Claude Code in Action', url: 'https://verify.skilljar.com/c/tq9qfui7nrwo' },
  { date: '2025-12', by: 'MongoDB', name: 'Building AI Agents with MongoDB', url: 'https://www.credly.com/badges/4c1bebb2-029d-4340-b8d7-28dfd25b5d62' },
  { date: '2025-12', by: 'MongoDB', name: 'Building RAG Apps Using MongoDB', url: 'https://www.credly.com/badges/e057697e-2d0f-4c11-9281-ac87191fc595' },
  { date: '2025-12', by: 'MongoDB', name: 'Building AI-Powered Search with MongoDB Vector Search', url: 'https://www.credly.com/badges/2f4ee727-8eee-4906-812b-7e642861697b' },
] as const;

// 수료 칩 앞의 로고
export const LOGOS = {
  Anthropic: 'M17.3041 3.541h-3.6718l6.696 16.918H24Zm-10.6082 0L0 20.459h3.7442l1.3693-3.5527h7.0052l1.3693 3.5528h3.7442L10.5363 3.5409Zm-.3712 10.2232 2.2914-5.9456 2.2914 5.9456Z',
  MongoDB: 'M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0111.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 003.639-8.464c.01-.814-.103-1.662-.197-2.218zm-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405z',
};
