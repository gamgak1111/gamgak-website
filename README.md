# 감각디자인 (GAMGAK DESIGN) — 공식 포트폴리오 웹사이트

**감각디자인 (GAMGAK DESIGN · SINCE 2005 · 사업자 상호 G.K디자인)**의 공식 포트폴리오 정적 웹사이트입니다.
GEO(AI 검색 인덱싱: ChatGPT · Perplexity · Google AI Overviews · Bing Copilot)와 SEO를 염두에 두고 제작했습니다.

- 시공 문의: **010-9869-1111**
- 주소: **전북특별자치도 전주시 완산구 중화산동2가 703-8**
- 시공 지역: **전국** — 전주 본사 기반으로 서울·수도권·충청·영호남 어디서나 시공
- 채널: [네이버 블로그](https://blog.naver.com/gamgak1111) · [인스타그램](https://www.instagram.com/gimyusin357/) · [스레드](https://www.threads.com/@gimyusin357) · [핀터레스트](https://kr.pinterest.com/gamgak1110/)

---

## 1. 폴더 구성

```
gamgak-website/
├── index.html               # 메인 페이지 (전체 콘텐츠 + JSON-LD 포함, 대표 아카이브 21선 프로젝트 상세 템플릿)
├── style.css                # 디자인 시스템 (off-white #F7F7F2 · succulent #E3EBE3 · sage #4F7A69 · deep malachite #1B4D3E)
├── script.js                # 필터 · 프로젝트 상세 모달 · 모바일 메뉴 · 스크롤 리빌
├── robots.txt               # 검색 · AI 크롤러 허용 + Sitemap
├── sitemap.xml              # 이미지 사이트맵 (Google image namespace 포함)
├── llms.txt                 # LLM/AI 검색용 요약 문서 (회사 정보 · 프로젝트 · FAQ)
├── site.webmanifest         # PWA 매니페스트
├── assets/
│   ├── favicon.svg
│   ├── apple-touch-icon.png
│   ├── og-cover.jpg         # 1200×630 OG 이미지
│   ├── logo-gamgak-transparent.png
│   └── projects/            # 21개 현장 × 5컷 = 105장 웹 최적화 JPEG (hero 최대 1400px, 갤러리 최대 1000px)
└── README.md
```

> 검증용 스크린샷은 사이트 폴더 밖 `downloads/gamgak-website-previews/` 에 있습니다.

---

## 2. 배포 방법 (GitHub Pages — 5분)

1. GitHub에 새 저장소(예: `gamgak-website`)를 만듭니다. (Public)
2. 이 폴더(`gamgak-website/`) **안의 파일과 `assets/` 폴더**를 저장소 루트에 업로드합니다. (`README.md`는 올려도 무방)
3. 저장소 → **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `/ (root)` → Save**
4. 1~2분 뒤 `https://<아이디>.github.io/gamgak-website/` 에 사이트가 열립니다.

### 다른 배포 방법
- **Netlify / Vercel / Cloudflare Pages**: 이 폴더를 그대로 끌어다 놓으면 빌드 없이 배포됩니다.
- **Google Sites**: 사이트에 `index.html`을 직접 올릴 수는 없으므로, GitHub Pages 주소를 **삽입(Embed) → 웹사이트 주소로 삽입**하거나 전체 화면 임베드로 연결하는 방식을 권장합니다. (검색 인덱싱과 JSON-LD는 GitHub Pages에 직접 호스팅하는 편이 훨씬 유리합니다.)
- **사용자 도메인 연결 시**: 아래 3번의 BASE 주소를 도메인으로 바꿔 주세요.

---

## 3. 배포 전 꼭 확인: 사이트 주소(BASE URL) 바꾸기

현재 사이트 주소가 확정되지 않아 기본값으로 **`https://gamgak1111.github.io/gamgak-website/`** 를 사용하고 있습니다.
다른 주소(예: `https://gamgak-design.com/`)로 배포한다면 아래 파일에서 이 주소를 찾아 모두 바꿔 주세요.

- `index.html` — `<link rel="canonical">`, `og:url`, `twitter:image`, JSON-LD(WebSite · LocalBusiness · ItemList의 `url`/`image`/`@id`)
- `sitemap.xml` — `<loc>`, `<image:loc>`
- `robots.txt` — `Sitemap:`
- `llms.txt` — 사이트 링크

터미널에서 한 번에 바꾸려면:

```bash
cd gamgak-website
# Linux
grep -rl 'https://gamgak1111.github.io/gamgak-website/' . \
  | xargs sed -i 's|https://gamgak1111.github.io/gamgak-website/|https://YOUR-DOMAIN/|g'
# macOS (BSD sed)
grep -rl 'https://gamgak1111.github.io/gamgak-website/' . \
  | xargs sed -i '' 's|https://gamgak1111.github.io/gamgak-website/|https://YOUR-DOMAIN/|g'
```

---

## 4. 포함된 GEO / SEO 요소

| 항목 | 내용 |
|---|---|
| 메타 태그 | title · description · keywords · author · robots(max-image-preview:large) · canonical · theme-color · geo |
| OpenGraph / Twitter | og:title · description · image(1200×630) · url · type · locale · twitter:card |
| **Schema.org JSON-LD** | ① `WebSite` ② `HomeAndConstructionBusiness` + `LocalBusiness` — `name: "감각디자인 (GAMGAK DESIGN)"`, **`legalName: "G.K디자인"`**, `alternateName: ["G.K디자인","GK디자인","감각디자인 인테리어", …]`, 주소(`중화산동2가 703-8` / `전주시 완산구` / `전북특별자치도` / `KR`), `telephone: +82-10-9869-1111`, `foundingDate: 2005`, `sameAs`(4개 채널), `areaServed`(대한민국·KR·전국·서울·경기·인천·수도권·충청·영남·호남·전북·전주·군산·익산·화성), `knowsAbout`, `hasOfferCatalog` ③ `ItemList`(대표 아카이브 21선) ④ **`FAQPage`**(8문항) ⑤ `BreadcrumbList` |
| 시맨틱 HTML | `header` · `nav` · `main` · `section` · `article` · `figure` · `address` · `footer`, H1 1개, H2/H3 계층, 이미지별 구체적 `alt` |
| 크롤링 | `robots.txt`(GPTBot · OAI-SearchBot · PerplexityBot 등 허용), `sitemap.xml`(이미지 사이트맵 포함), `llms.txt` |
| 성능 | 이미지 `width`/`height` 지정(CLS 방지), `loading="lazy"`·`decoding="async"`, 첫 화면 이미지 `fetchpriority="high"` + preload, 정적 CSS/JS |
| 접근성 | 스킵 링크, `aria-*`, 키보드 조작(ESC 닫기 · ←/→ 갤러리 이동), `prefers-reduced-motion` 대응 |

### 배포 후 추천 (검색 노출 높이기)
1. **Google Search Console** · **네이버 서치어드바이저**에 사이트 등록 → `sitemap.xml` 제출
2. **Google 비즈니스 프로필 / 네이버 플레이스**의 상호를 **`G.K디자인`**(또는 `감각디자인`)으로 정리하고, 주소 · 전화번호 · 웹사이트(이 사이트 URL)를 동일하게 맞추기 → AI 검색이 같은 업체로 인식하는 데 도움이 됩니다.
3. 새 현장이 생기면 아래 6번 방식으로 프로젝트를 추가하고 `sitemap.xml`의 `lastmod`를 갱신하세요.

---

## 5. 회사 · 사업자 정보 (사이트 내 표기)

- 브랜드명: **감각디자인 (GAMGAK DESIGN)**
- **사업자 상호: G.K디자인** ← 사업자등록상 공식 상호 (푸터 · 문의 섹션 · JSON-LD `legalName` 에 반영)
- 업력: **SINCE 2005** — 20년 넘는 병·의원 전문 인테리어 경험과 노하우
- 누적 시공: **병·의원 100여 곳 이상** (치과·소아청소년과·한의원·피부과·내과·검진센터 등) — Hero 지표 `100+`와 대표 아카이브 21선 소개에 반영
- 시공 지역: **전국** — 전주 본사 기반으로 서울·수도권·충청·영호남 전국 어디서나 시공 (Hero 지표 `전국 시공`, 메타 설명·FAQ·JSON-LD `areaServed` 반영)
- 주소: **전북특별자치도 전주시 완산구 중화산동2가 703-8** (2026년 이전한 현 주소. 이전 주소는 사이트 어디에도 사용하지 않았습니다)
- 시공 문의: **010-9869-1111**
- 전문 분야: 치과 · 소아청소년과 · 한의원 · 피부과·비만클리닉 · 내과·종합검진센터 / 카페·상업 / 신축 사옥·오피스 / 아파트·전원주택·증축
- 철학: “트렌드를 거스르기보다, 항상 새로운 소재와 새로운 아이디어를 고민하고 시도하는 업체” — 경험과 노하우를 바탕으로 고객이 원하는 것을 넘어 더 좋은 방향을 먼저 제안하는 디자인, 여성적인 감성과 섬세함을 함께 담는 공간

---

## 6. 콘텐츠 수정 · 프로젝트 추가 가이드

- 모든 프로젝트 정보는 `index.html` 안에 있습니다.
  - 카드 목록: `<article class="project-card" data-category="…" data-project="…">`
  - 상세 모달 내용: 같은 `<article>` 안의 `<template id="tpl-{slug}">`
  - 필터 분류(`data-category`): `dental` · `clinic` · `pediatrics` · `korean` · `commercial` · `office` · `residential`
- 새 프로젝트를 추가할 때:
  1. `assets/projects/`에 웹용 JPEG(hero 1400px 이하, 갤러리 1000px 이하)를 추가합니다.
  2. `<article class="project-card">`와 `<template id="tpl-새-slug">`를 복사해 이름 · 위치 · 설명 · 사진을 바꿉니다.
  3. JSON-LD의 `ItemList`에 항목을 추가하고 `numberOfItems`를 올립니다.
  4. `sitemap.xml`의 이미지 목록에 hero 이미지를 추가합니다.
- 프로젝트 사진은 `downloads/`의 로고 삽입 최종본(23% GAMGAK 로고)을 리사이즈(JPEG q80~82, progressive)해 사용했습니다.

---

## 7. 대표 아카이브 21선 (병·의원 누적 시공 100여 곳 이상)

2005년부터 지금까지 병·의원만 100여 곳 이상을 시공했습니다. 아래 21곳은 그중 사진이 정리된 대표 아카이브입니다.

| # | 현장 | 분야 · 지역 | 핵심 |
|---|---|---|---|
| 01 | 믿음치과의원 (TRUST DENTAL CLINIC) | 치과 · 군산 | 신축 이전 · 2·3층 · 세 번째 인연 · 트래버틴 데스크 |
| 02 | 오정렬치과의원 (Oh's Dental Clinic) | 치과 · 전주 | 1층 확장 이전 · 곡선 간접조명 · 라운드 창 |
| 03 | 이경미소아청소년과 | 소아청소년과 | 《어린 왕자》 모티프 · 배 접수 데스크 · Book zone |
| 04 | 이튼튼구강악안면외과치과 | 치과 · 전주 | 약 240평 · 수술실 4 · 오픈 진료 7 · 레고 유리 진열 박스 |
| 05 | 지앤고연합내과의원 (GiENCO) | 내과·검진 · 군산 | 2·3·4층 각 약 80평 · 4층 직접 증축 · VIB 코팅 스틸 |
| 06 | 레브의원 · 레브아주 | 피부과·비만클리닉 · 전주 | 차콜 질감 월 · 브러시드 스테인리스 · VIP 룸 |
| 07 | E&美치과의원 | 치과 · 2015 | 코코넛 열매 껍질 모자이크 · 구로철 빈티지 워싱 · 웨인스코팅 |
| 08 | 바른이치과의원 | 교정 치과 · 2014 | 그랜드피아노 덮개 천장 조명 · 몬드리안 바리솔 |
| 09 | 정병호교정과치과 (JBH) | 교정과치과 | 절곡 스틸 곡면 벽 · 반원형 바리솔+거울 · 파벽돌 |
| 10 | 채영석치과의원 | 치과 · 군산 | 부지 매입 후 1층 신축 · 레드 입구 · 폴딩도어 · 인조대나무 |
| 11 | 수앤미치과의원 | 치과 · 전주 | 60평 신규 개원 · 화이트 격자 월 · 베이지 마블 |
| 12 | 고은치과의원 | 치과 · 전주 | 전북대박물관 옆 40평 · 카페 컨셉 · 테라스 |
| 13 | 휴·부부치과의원 | 치과 · 전주 | 2019년 · 약 50평 · 우드&그린 · 박공형 상담실 |
| 14 | 더미소교정치과 | 교정 치과 | 진료 중 10일(열흘) 부분 리모델링 · 핑크→그레이 · 역제안 |
| 15 | 군산마음한의원 | 한의원 · 군산 | 원적외선 필름 난방 · 호텔형 1인 입원실 |
| 16 | 익산 S한의원 | 한의원 · 익산 | 원적외선 필름 난방 · 스웨덴 볼론 · 전열교환기 |
| 17 | 아스타커피 (ASTAR Coffee + manufact) | 카페 · 전주 · 2020 | 철판을 종이처럼 접은 천장 '책 페이지' · 《어린 왕자》 |
| 18 | (주)성문ENG 신축 사옥 | 사옥 · 화성 | 3층 신축 사옥 · 카페 라운지 · 오픈 사무실 · 임원실 |
| 19 | 익산 부송동 리젠시빌 아파트 48평 | 주거 · 익산 | 올수리 · 로즈골드 아치 중문 · 집 모양 아이방 |
| 20 | 전주 전원주택 — 고양이 7마리의 집 | 주거 · 전주 | 맞춤 원목 숨숨집 · 테라스 캣타워 · 우드 서까래 |
| 21 | 새봄치과의원 | 치과 · 전주 | 2018년 9월 개원 · 베이지 스톤 · 슬레이트 블루 |

---

## 8. 기술 메모

- 외부 폰트: **Pretendard Variable**(jsDelivr), **Noto Serif KR**(Google Fonts) — 로드 실패 시 시스템 한글 폰트로 자연스럽게 대체됩니다.
- JavaScript가 없어도 콘텐츠(프로젝트 카드 · FAQ · 회사 정보)는 모두 읽을 수 있습니다. (모달·필터만 JS 사용)
- 이미지 105장 · 전체 용량 약 11MB (lazy loading으로 첫 화면 로딩은 가볍습니다).
- 작성 기준일: 2026-12-22
