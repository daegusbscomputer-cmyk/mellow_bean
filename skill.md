---
name: mellow-bean-site
description: MELLOW BEAN 카페 원페이지 웹사이트 제작 가이드. 이 사이트의 HTML/CSS/JS를 만들거나 수정할 때 반드시 이 문서를 먼저 읽고 따른다.
---

# MELLOW BEAN 웹사이트 제작 가이드

회의에서 정한 디자인 결정사항이다. 사이트를 만들거나 고칠 때 이 문서와 다른 선택을 하지 않는다.
새로운 결정이 필요하면 임의로 정하지 말고 사용자에게 먼저 묻는다.

## 1. 회의 결정 요약

| 항목 | 결정 |
|---|---|
| 분위기 | 따뜻한 내추럴 — 편안하고 아늑한 동네 카페, 사진이 주인공 |
| 색상 | 따뜻한 흰색 + 부드러운 검정 (흑백 기반, 따뜻함은 사진이 담당) |
| 구성 | 원페이지 스크롤 |
| 글꼴 | 제목은 명조(세리프), 본문은 고딕 |
| 섹션 | Hero → About → Menu → Space → Visit → Footer |
| 메뉴 표시 | 사진 카드 |
| 움직임 | 화려하게 — 단, 아래 3가지 효과만 사용 |
| 언어 | 영문 제목 + 한글 본문 |
| 매장 정보 | 가상 정보 (아래 7장 참고) |

## 2. 기술 규칙

- 순수 **HTML + CSS + JavaScript**만 사용한다. 프레임워크·라이브러리(React, Bootstrap, jQuery 등)는 쓰지 않는다.
- 외부에서 불러오는 것은 **웹폰트**와 **Supabase 메뉴 데이터**만 허용한다.
  - Supabase는 라이브러리(supabase-js) 없이 브라우저 기본 `fetch`로 REST API를 호출한다.
  - 사이트에는 공개용 키(Publishable / anon)만 넣는다. secret·service_role 키는 절대 넣지 않는다.
- 파일 구조:
  ```
  index.html
  css/style.css
  js/config.js       ← Supabase 주소와 공개용 키
  js/main.js         ← 헤더, 모바일 메뉴, 인트로, 스크롤 효과
  js/menu.js         ← 메뉴 불러오기, 페이지 번호, 상세 팝업
  images/            ← 웹용 이미지 (originals/ 폴더는 사용하지 않음)
  sql/               ← Supabase SQL Editor에 붙여넣을 SQL 파일
  ```
- 모든 색상·글꼴·간격은 `:root`의 CSS 변수로 정의하고, 본문 CSS에서는 변수만 사용한다.
- 시맨틱 태그를 사용한다: `header`, `nav`, `main`, `section`, `footer`.
- 모든 `<img>`에는 한글 `alt`를 넣고, 첫 화면 아래 이미지에는 `loading="lazy"`를 붙인다.

## 3. 색상

```css
:root {
  --color-bg:        #FAF8F4; /* 따뜻한 흰색 — 기본 배경 */
  --color-bg-alt:    #F2EEE7; /* 살짝 진한 배경 — 섹션 구분용 */
  --color-text:      #1C1A17; /* 부드러운 검정 — 본문·제목 */
  --color-text-sub:  #8A847B; /* 웜그레이 — 보조 문구, 영문 라벨 */
  --color-line:      #E8E3DA; /* 연한 베이지 — 구분선, 테두리 */
  --color-overlay:   rgba(28, 26, 23, 0.45); /* 사진 위 글자용 어둡게 덮기 */
}
```

- 위 6가지 외의 색은 추가하지 않는다. 브라운·골드 같은 포인트 색도 쓰지 않는다.
- 버튼은 검정 배경 + 흰 글자, 또는 검정 테두리 + 검정 글자 두 가지만 쓴다.
- 섹션 배경은 `--color-bg`와 `--color-bg-alt`를 번갈아 써서 구분한다.

## 4. 글꼴

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Noto+Serif+KR:wght@400;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css">
```

```css
:root {
  --font-display: 'Cormorant Garamond', 'Noto Serif KR', serif; /* 영문 제목, 로고 */
  --font-heading: 'Noto Serif KR', serif;                        /* 한글 제목, 메뉴 이름 */
  --font-body:    'Pretendard', -apple-system, sans-serif;       /* 본문 전체 */
}
```

| 용도 | 글꼴 | 크기 (데스크톱 / 모바일) | 비고 |
|---|---|---|---|
| 로고 (Hero) | display | 72px / 36~44px | 자간 0.08em, 항상 한 줄 (`11vw`로 화면 폭에 맞춤) |
| 섹션 제목 (영문) | display | 48px / 34px | 대문자, 자간 0.1em |
| 섹션 부제 (한글) | heading | 18px / 16px | `--color-text-sub` |
| 메뉴 이름 | heading | 20px / 18px | |
| 본문 | body | 17px / 16px | 줄간격 1.8 |
| 작은 라벨 | body | 13px | 대문자, 자간 0.15em |

- 크기는 `clamp()`를 써서 화면 크기에 따라 자연스럽게 바뀌게 한다.

## 5. 레이아웃

- 콘텐츠 최대 너비: `1200px`, 좌우 여백: 데스크톱 `40px` / 모바일 `20px`
- 섹션 위아래 여백: 데스크톱 `140px` / 모바일 `80px` — 여백을 넉넉하게 두는 것이 핵심이다.
- 반응형 기준점: `768px`(태블릿), `1024px`(데스크톱). **모바일 화면부터** 작성한다.
- 모서리: 사진·카드는 `4px`의 아주 작은 둥글기만 준다. 버튼은 `0`(각진 모양).
- 그림자는 쓰지 않는다. 구분이 필요하면 `--color-line` 선을 쓴다.

## 6. 섹션별 구성

### Header (고정 메뉴바)
- 왼쪽 로고 `MELLOW BEAN`(display 글꼴), 오른쪽 메뉴 `About · Menu · Space · Visit`
- 처음에는 Hero 위에 투명하게 겹쳐 있고(흰 글자), 스크롤을 내리면 `--color-bg` 배경 + 검정 글자 + 아래쪽 선으로 바뀐다.
- 메뉴를 누르면 해당 섹션으로 부드럽게 스크롤한다 (`scroll-behavior: smooth`, 고정 헤더 높이만큼 `scroll-margin-top`).
- 모바일: 햄버거 버튼 → 전체 화면 메뉴.

### Hero — `images/cafe-interior.jpg`
- 화면 전체 높이(`100svh`) 배경 사진 + `--color-overlay`로 어둡게 덮어 글자가 잘 보이게 한다.
- 가운데 정렬:
  - 작은 라벨: `SPECIALTY COFFEE & DESSERT`
  - 로고: `MELLOW BEAN`
  - 타이핑 문구: `천천히, 부드럽게 머무는 시간`
- 하단 가운데에 아래로 내려가라는 작은 스크롤 표시(얇은 선 또는 화살표).

### About — `OUR STORY` / `images/pour-over-coffee.jpg`
- 2단: 왼쪽 사진, 오른쪽 글 (모바일은 사진 위, 글 아래).
- 부제: `한 잔에 담는 느린 마음`
- 본문 예시:
  > 멜로우빈은 '부드러운 콩'이라는 이름처럼, 서두르지 않는 커피를 내립니다.
  > 매일 아침 그날 쓸 원두를 직접 고르고, 한 잔 한 잔 손으로 천천히 내려
  > 커피 본연의 단맛과 향을 살립니다. 바쁜 하루 속 잠시 쉬어가는 자리가 되고 싶습니다.

### Menu — `MENU` / Supabase에서 불러오는 사진 카드
- 부제: `멜로우빈의 시그니처`
- **메뉴 내용은 HTML에 쓰지 않는다.** Supabase `menus` 표에서 `is_active = true`인 메뉴를 `sort_order` 순서로 불러와 `js/menu.js`가 그린다.
- 메뉴 추가·수정·숨기기·삭제는 SQL로 한다 (`sql/02_manage_menus.sql` 참고).
- 카드 배치: 휴대폰 2열 → 태블릿 3열 → 데스크톱 4열. 넘치면 다음 줄로.
- **한 페이지에 12개.** 12개를 넘으면 아래에 페이지 번호 `‹ 1 2 … ›`를 보여준다 (1페이지뿐이면 숨김).
  - 페이지 버튼: 44px 정사각, 검정 테두리. 현재 페이지는 검정 배경 + 흰 글자.
  - 페이지를 바꾸면 Menu 섹션 맨 위로 스크롤하고, 카드 등장 효과를 다시 재생한다.
- 카드 = 사진(세로 4:5 비율, `object-fit: cover`) + 메뉴 이름 + 영문 이름 + 가격 + 한 줄 설명.
- 사진 경로가 비었거나 틀리면 연한 베이지(`--color-line`) 빈 칸을 보여준다.
- **카드 어디를 눌러도 상세 팝업**이 열린다 (`<dialog>` 사용).
  - 팝업 = 큰 사진 + `MENU` 라벨 + 이름 + 영문 이름 + 가격 + 설명.
  - 데스크톱은 사진·글 2단, 휴대폰은 사진 위·글 아래.
  - 닫기: × 버튼, 바깥 어두운 영역 클릭, ESC 키.
- DB에서 온 글자는 `textContent`로만 넣는다 (HTML로 해석하지 않음).
- 불러오는 중 / 오류 / 메뉴 없음 상태에는 안내 문구를 가운데 작게 보여준다.

`menus` 표의 칸:

| 칸 | 뜻 | 예 |
|---|---|---|
| name_ko | 메뉴 이름 (한글) | 카페라떼 |
| name_en | 메뉴 이름 (영문) | Cafe Latte |
| price | 가격 (숫자) | 5500 → 화면에는 5,500 |
| description | 한 줄 설명 (카드·팝업에 표시) | 고소한 우유와… |
| image_path | 사진 경로 | images/cafe-latte.jpg |
| sort_order | 보이는 순서 (작은 숫자가 앞) | 1 |
| is_active | 판매 중이면 true, 숨기면 false | true |

### Space — `SPACE` / `images/latte-cookie-set.jpg`
- 2단: 왼쪽 글, 오른쪽 큰 사진 (About과 반대 방향으로 배치해 단조로움을 피한다).
- 부제: `햇살이 머무는 자리`
- 본문 예시:
  > 큰 창으로 햇살이 들어오는 창가 자리, 초록 식물과 작은 꽃이 놓인 테이블.
  > 커피 한 잔과 쿠키 하나로 충분한 오후를 보내보세요.
- 특징 3가지를 작은 목록으로: `창가 좌석` · `반려식물 가득한 공간` · `무료 Wi-Fi & 콘센트`

### Visit — `VISIT US`
- 부제: `멜로우빈으로 오시는 길`
- 2단: 왼쪽 정보, 오른쪽 지도 이미지 `images/cafe-map.jpg` (빨간 원으로 위치 강조. 원이 잘리지 않도록 이미지를 자르지 않는다).
- 1024px 미만에서는 정보 → 지도 순서로 쌓는다. 지도를 누르면 원본 크기로 새 창에서 열린다 (작은 화면에서 "지도를 누르면 크게 볼 수 있어요" 안내).
- 정보 항목 (아래 7장 가상 정보 사용).

### Footer
- 배경 `--color-text`(검정), 글자 `--color-bg`.
- 로고, 짧은 문구 `Slow coffee, mellow moments.`, 인스타그램, `© 2026 MELLOW BEAN`

## 7. 가상 매장 정보 (연습용)

> 실제 정보가 아니다. 나중에 실제 정보로 바꿀 수 있도록 HTML 한 곳에만 모아서 쓴다.

- 주소: 서울시 마포구 멜로우길 12, 1층
- 영업시간: 매일 10:00 – 21:00 (라스트오더 20:30)
- 휴무: 매주 월요일
- 전화: 02-1234-5678
- 인스타그램: @mellowbean.cafe

## 8. 움직임 (애니메이션)

"화려하게"로 정했지만 **아래 4가지만** 쓴다. 슬라이드쇼·패럴랙스는 쓰지 않는다.

1. **인트로 (Hero, 페이지를 열 때)**
   - 라벨 → 로고 순서로 아래에서 위로 페이드인 (각 0.8초, 0.3초 간격)
   - 로고가 나타난 뒤 문구 `천천히, 부드럽게 머무는 시간`을 한 글자씩 타이핑 (글자당 약 90ms, 끝에 커서 `|` 깜빡임)
   - 배경 사진은 1.1배에서 1배로 천천히 줌아웃 (약 6초)

2. **스크롤 등장 효과**
   - 섹션 제목·글·사진이 화면에 들어오면 아래에서 30px 올라오며 페이드인 (0.8초)
   - 메뉴 카드·특징 목록처럼 여러 개가 나란한 요소는 0.12초 간격으로 하나씩 순서대로 등장
   - `IntersectionObserver`로 구현하고, 한 번 나타난 요소는 다시 숨기지 않는다.

3. **메뉴 카드 호버 효과**
   - 마우스를 올리면 사진이 1.08배로 천천히 확대 (0.6초)
   - 사진 아래쪽에서 반투명 검정 막과 함께 한 줄 설명이 스르르 올라온다.
   - 터치 기기(`@media (hover: none)`)에서는 호버가 없으므로 설명을 사진 아래에 항상 보여준다.

4. **메뉴 상세 팝업**
   - 열 때: 배경이 어두워지며(0.5초) 팝업이 아래에서 올라오며 페이드인 (0.5초)
   - 닫을 때: 살짝 내려가며 사라진 뒤(0.3초) 닫힌다.

공통 규칙:
- 움직임은 `ease-out` 계열로 부드럽게 한다. 통통 튀는 효과(bounce)는 쓰지 않는다.
- `transform`과 `opacity`만 움직인다 (화면이 버벅이지 않게).
- `@media (prefers-reduced-motion: reduce)`이면 모든 움직임을 끄고 바로 보여준다.

## 9. 이미지 사용 규칙

| 파일 | 위치 |
|---|---|
| cafe-interior.jpg | Hero 배경 |
| pour-over-coffee.jpg | About |
| (Supabase `image_path`) | Menu 카드·팝업 — 새 메뉴 사진은 `images/`에 넣고 경로를 SQL에 적는다 |
| latte-cookie-set.jpg | Space |
| cafe-map.jpg | Visit 지도 (빨간 원 표시는 originals/cafe-map.jpg에 덧그린 것) |

- 사진 하나는 한 곳에서만 쓴다. (메뉴 사진은 예외: 팝업에서 같은 사진을 크게 보여준다)
- `images/originals/`의 원본 파일은 사이트에서 참조하지 않는다.
- About·Space 사진은 가로 600px 작은 버전(`이름-600.jpg`)을 함께 만들어 `srcset`으로 연결한다. 휴대폰은 작은 사진을 받는다.
- 메뉴 사진은 Supabase에 적힌 경로 하나만 쓴다 (작은 버전 없음). 새 메뉴 사진도 가로 1200px 이하 JPG로 줄여서 넣는다.

## 10. 반응형 기준

| 화면 | 너비 | 주요 변화 |
|---|---|---|
| 휴대폰 | ~767px | 1단, 햄버거 메뉴, 메뉴 카드 2열(가격은 이름 아래) |
| 태블릿 세로 | 768~1023px | About·Space 2단, 메뉴 카드 3열, Visit는 1단(지도 크게) |
| 태블릿 가로·데스크톱 | 1024px~ | 메뉴 카드 4열, Visit 2단 |

- 터치 기기(`hover: none`)는 화면 크기와 관계없이 메뉴 설명을 항상 보여준다.
- 누를 수 있는 요소(메뉴 링크, 버튼)는 높이 44px 이상을 확보한다.

## 11. 완성 전 체크리스트

- [ ] 색상이 3장의 CSS 변수만 쓰는가
- [ ] 휴대폰(320px·375px)·태블릿(768px·1024px)·데스크톱(1440px)에서 모두 깨지지 않는가
- [ ] 헤더 메뉴를 누르면 해당 섹션으로 정확히 이동하는가 (헤더에 가려지지 않는가)
- [ ] 인트로 타이핑이 한 번만 실행되고 끝까지 표시되는가
- [ ] 스크롤 등장 효과가 모든 섹션에서 동작하는가
- [ ] 터치 기기에서 메뉴 설명이 보이는가
- [ ] 모든 이미지에 `alt`가 있고 경로가 `images/`로 시작하는가
- [ ] 브라우저 콘솔에 에러가 없는가
