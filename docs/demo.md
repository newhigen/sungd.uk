# 앱 데모 (/demo)

카드에서 앱을 고르면 가상의 폰, 태블릿, 시계, 노트북 가운데 그 앱이 사는 기기가 뜬다. 앱 화면은 실제 앱의 화면 코드를
웹으로 옮긴 것이고 자료만 지어냈다. 도구 글의 「데모 보기」는 그 앱 하나를 글 위에 띄운다
(`src/components/ToolDemo.astro`, 크기와 주소는 `demo.ts` 의 `single`). 위젯인 한달만 `/demo/#wallcal` 로 간다.

```
src/data/demo.ts         앱 목록. 이름, 한 줄, 기기. PC 앱은 뜨는 자리(web, ext, app)와 주소
src/pages/demo.astro     카드와 기기의 뼈대
src/scripts/demo.js      기기 동작 — 홈, 뒤로, 알림, 창, 시각과 날씨
src/styles/demo.css      모양. 이름이 짧아 모두 .dm 안에 가둔다
public/demo/apps/        앱 화면. 한 파일에 하나. w- 로 시작하면 시계 앱이나 홈 위젯
public/demo/t/           카드 그림 (webp)
```

## 앱 화면의 약속

부모(`demo.js`)와 `postMessage` 로 주고받는다. 날짜는 늘 2026-12-29 (화)다.

| 방향 | 메시지 | 뜻 |
|---|---|---|
| 받기 | `{type:'ctx', t, rain, place, shared}` | 시각(분), 비, 장소, 기기끼리 나누는 값. 바뀔 때마다 온다 |
| 받기 | `{type:'back'}` | 뒤로. 닫을 것이 없으면 `exit` 를 보낸다 |
| 보내기 | `{type:'ready'}` | 준비되면 한 번. 그 뒤로 `ctx` 가 온다 |
| 보내기 | `{type:'bar', fg, nav, navfg}` | 폰 상태 표시줄 글자색, 아래 띠의 바탕과 단추색 |
| 보내기 | `{type:'toast', text}` | 토스트 |
| 보내기 | `{type:'set', key, value}` | `shared` 의 값을 바꾼다 (`seat` `pills` `todos` `coupons` `memos` `wo`) |
| 보내기 | `{type:'exit'}` | 홈으로 |

- 폰은 360 x 748px 이고 위 34px, 아래 44px 는 부모가 덮는다. PC 창은 크기가 바뀐다.
- 바깥에는 글꼴만 요청한다. `demo.js` 가 `sandbox` 를 걸어 localStorage, 쿠키, 서비스 워커를 못 쓴다.
- 위쳐 3 길잡이의 지도는 새로 그렸고 아이콘은 Phosphor(MIT)다. 게임에서 꺼낸 그림은 싣지 않는다. 카공 확장의 음악과 카페 소리는 CC0 다.
- ai, books, writing.sungd.uk 는 공개 사이트를 그대로 띄운다. 이 방문도 각 사이트의 통계에 잡힌다.

## 앱을 더할 때

1. `public/demo/apps/<슬러그>.html` 을 만든다. 자료는 지어낸다. 실제 역, 동네, 회사, 사람, 약, 금액, 내부 주소가 없는지 검색한다.
2. `src/data/demo.ts` 에 한 줄 넣는다. 폰 앱은 `demo.js` 의 `HOME` 이나 `DOCK` 에도 넣어야 폰 홈에 선다.
3. 카드 그림을 `public/demo/t/<슬러그>.webp` 로 넣는다.
4. 다른 앱 안에 든 도구는 카드를 따로 두지 않고 `demo.ts` 의 `INSIDE` 에 넣는다. 「Now 대화창」이 그렇다. 「데모 보기」가 그 앱을 연다.
