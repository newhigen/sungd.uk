# sungd.uk

대표 사이트. 홈(경력, 만든 도구, 노트), 앱(/apps), 노트(/notes), 소개(/about), 이력서(/cv), 활동(/activity). Astro.

## 실행

```sh
npm install
npm run dev       # localhost:4321
npm run cv-pdf    # 이력서 PDF 다시 굽기 (public/cv/sungduk-cho-cv.pdf)
```

## 어디를 고치나

```
src/components/Home.astro   홈. 내용은 src/data/home.ts (경력, 학력, 고른 도구)
src/content/tools/          도구 한 편 = YAML 하나. 쓰는 법은 docs/tools.md
src/components/ToolGroups.astro  /apps 의 personal 목록. 위에 대표 여섯, 아래에 갈래마다 이름. 갈래와 대표는 src/data/toolGroups.ts. 홈의 도구 줄은 src/data/home.ts 의 HOME_ROWS
src/data/released.ts        정식으로 낸 앱(/apps 맨 위 released). 받기 주소와 그림
src/styles/motion.css     도구 목록과 한 편의 움직임. 동작은 src/scripts/motion.ts
src/content/{why,making}/   개발기 전체(/apps/<슬러그>/log). 옛 부품은 src/legacy/
src/content/notes/          노트 (/notes)
src/pages/demo.astro        앱 데모 (/demo). 목록은 src/data/demo.ts, 앱 화면은 public/demo/apps/. 쓰는 법은 docs/demo.md
public/p/<슬러그>/          도구의 그림. tools/pull-<슬러그>.py 가 앱 저장소에서 가져온다
src/components/Nav.astro    모든 화면의 위 메뉴. 왼쪽은 만든 것, 오른쪽은 나
src/layouts/Front.astro     홈, 소개, 이력서, 활동이 같이 쓰는 틀(⌘K, 글꼴과 색). 모양은 src/styles/home.css
src/layouts/Shell.astro     도구와 노트가 같이 쓰는 틀(⌘K, 글꼴)
src/components/About.astro  소개 (/about, /en/about). 도구 문장은 이 파일의 DAY(지금도 쓰는 것만), 책 표지는 src/data/shelf.ts 가 독서 기록에서 읽는다
src/components/Activity.astro  활동 (/activity, /activity/en). 내용은 src/data/activity.ts
src/components/Cv.astro     이력서 (/cv, /cv/en). 내용은 src/data/cv.ts, 모양과 인쇄(PDF)는 src/styles/cv.css
public/share/               홈, 소개, 이력서 링크를 공유할 때 뜨는 그림. npm run share 가 굽는다. 이력서는 경력, 홈과 소개는 라이브 홈의 최근 넉 달 로그다. 회사나 기간은 scripts/build-share.mjs 에 따로 적혀 있다
public/cv/                  이력서 PDF. npm run cv-pdf 가 /cv 를 인쇄해 굽는다. 내용이나 모양을 고치면 다시 굽는다
public/kagong/           카공 소개와 개인정보 안내. 손으로 관리하는 HTML
```

## 배포

main 에 머지하면 `.github/workflows/deploy.yml` 이 빌드해 GitHub Pages 로 올린다.

## ⚠ 경고

- 옛 주소 `/tools/…` 는 `astro.config.mjs` 가 `/apps/…` 로 넘긴다. 공유된 링크가 있으니 지우지 않는다.
- `feat` 커밋은 본문에 `EN: <영어 제목>` 한 줄을 적는다(32자 안쪽). 영문 홈의 로그가 읽고, 없으면 그 커밋은 영문에 안 나온다.
- 노트를 쓰면 머리에 `titleEn` 도 적는다. 없으면 빌드가 멈춘다.
- 도구 글에는 소스 저장소 링크를 달지 않는다. 집과 회사 동네, 사람 이름, 금액이 그림에 드러나지 않게 가린다.
- 약 관리(`pillbox`)의 그림과 시안은 여기 사본을 직접 고친다. 앱 저장소에서 다시 복사하지 않는다.
- `src/legacy/styles/site.css` 는 옛 개발기에만 쓴다. 새 화면은 `shell.css`, `tool.css`, `note.css` 에 접두어(`sx-`, `tl-`, `nt-`)를 붙여 쓴다.
- 앱 데모(`public/demo/`)의 자료는 모두 지어낸 것이다. 앱 저장소의 실제 자료, 역과 동네, 이름을 옮기지 않는다.
- 카공 개인정보 안내(`/kagong/privacy/`)는 크롬 웹 스토어가 가리키는 주소다. 옮기거나 지우지 않는다. 안드로이드 앱용은 `/kagong/android/privacy/` 이고 구글 플레이가 가리킬 주소라 같다.
- 이력서 내용은 본인 확인 없이 바꾸지 않는다. `resume-studio` 의 master 데이터가 더 최신이어도 항목별로 묻는다.
- 이력서는 한국어와 영문을 같이 고친다. `src/data/cv.ts` 에 나란히 있다. 경력 개월 수(`duration`)는 손으로 적는다.
- 변천사는 `HISTORY.md`, 재편 배경은 `docs/reorg/`.
