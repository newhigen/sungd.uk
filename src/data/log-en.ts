// 영문 홈 로그의 제목. 커밋 본문에 「EN: 영어 제목」 줄이 있으면 그것을 쓰고, 여기는 그 줄이 없던 커밋만 적는다.
const TITLES: Record<string, string> = {
  '커밋 잔디에 주별 개수와 1년 합계를 보인다': 'Show weekly commit counts',
  '소개를 일, 도구, 책 세 판으로 나누고 옆에 실물을 붙인다': 'Split About into work, tools, books',
  '위 메뉴를 만든 것과 나로 나누고 모든 화면에서 같게 한다': 'Use one menu on every page',
  '활동을 홈과 같은 모양의 이름 칩으로 줄인다': 'Turn Activity into name chips',
  'HN 반응이 없는 까닭을 카드에 적는다': 'Say why a story has no HN take',
  '6주가 지난 소식도 「전체」로 본다': 'Keep stories older than six weeks',
  '댓글이 적은 글에도 HN 반응을 붙인다': 'Add HN takes to quieter threads',
  '안 본 글만 보고 오래된 것부터 읽게 한다': 'Read unread stories, oldest first',
  '독서 기록에서 종이책, 전자책, 오디오북을 구분해 볼 수 있게 한다': 'Tell paper, e-book, audio apart',
  '같은 달에 읽은 책을 읽은 순서대로 세운다': 'Order books by when I read them',
};
const MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// 영어 제목이 없으면 undefined. 부르는 쪽이 그 커밋을 건너뛴다
export function english(title: string, body: string): string | undefined {
  const book = title.match(/^(\d+)월에 읽은 『.+』[을를] 독서 기록에 더한다$/);
  return body.match(/^EN: *(.+)$/m)?.[1].trim() ?? TITLES[title] ?? (book ? `Add a book read in ${MONTH[+book[1] - 1]}` : /[가-힣]/.test(title) ? undefined : title);
}
