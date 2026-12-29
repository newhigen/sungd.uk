// 남이 받아 쓸 수 있게 정식으로 낸 것. /apps 맨 위에 하나씩 크게 선다. 이름과 아이콘은 src/content/tools/<슬러그>.yaml 에서 읽는다.
// 여기 적은 도구는 아래 갈래와 대표 여섯(toolGroups.ts 의 TOP)에서 빠진다
export const RELEASED = [
  {
    slug: 'kagong',
    line: '듣던 음악이 카페에서 나온다',
    tag: '크롬 확장, 무료',
    image: '/kagong/og.png',
    get: { href: 'https://chromewebstore.google.com/detail/jppahmifijhleilmcflabpklilcphfmg', label: '크롬에 추가' },
    page: '/kagong/',
  },
];
