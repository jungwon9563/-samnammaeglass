# 삼남매유리샷시 — 홈페이지 (정적 사이트)

인천광역시 남동구 경인로644번길 15 · 사업자등록번호 710-19-01258 · 전화 010-6285-6692 · 이메일 Phy6285@naver.com

Cloudflare Pages 등 정적 호스팅에 폴더째 올리면 바로 동작하는 순수 HTML/CSS/JS 사이트입니다. (빌드 과정 없음)

## 파일 구성

```
samnammae-glass-site/
├── index.html                              메인 페이지 (히어로 2단 + 실시간 간편 견적 신청 폼 · 블로그/카카오 위젯 · 대표님 소개 · 시공안내 · 실제 시공 갤러리 · 시공 영상 · 작업범위 · 진행절차 · 약속 배너 · FAQ · 블로그 · 오시는 길)
├── styles.css                              메인 스타일 (견적 폼 · 대표님 소개 · 갤러리 · 라이트박스 · 시공 영상 포함)
├── script.js                               메인 스크립트 (외부 주소 설정 변수 · 견적 신청 폼(FormSubmit AJAX + 문자/카카오 백업) · 블로그 위젯 · 카카오 · 갤러리 필터/라이트박스 · 시공 영상 단일 재생)
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── assets/
│   ├── hero.jpg                            히어로 — 실제 시공 사진(거실 3짝 발코니 샷시)에서 3:2 가로로 크롭 (1200×800)
│   ├── ceo-portrait.jpg                    대표님 소개 섹션 — 대표님 인물 사진 (배경·의상 보정, 698×893)
│   ├── service-glass.jpg                   시공분야 01 유리 교체 — 고층 파손 복층유리 로프 교체 (실제 시공 사진)
│   ├── service-sash.jpg                    시공분야 02 샷시 교체·수리 — 아파트 거실 베란다 이중창 (실제 시공 사진)
│   ├── service-door.jpg                    시공분야 03 도어 — 영림 터닝도어(유리 단열 중문) (실제 시공 사진)
│   ├── service-finish.jpg                  시공분야 04 방충망·거울·실리콘 코킹 — 샷시 상단 실리콘·우레탄 마감 (실제 시공 사진)
│   ├── shorts/                             시공 영상 5편 (세로형 9:16 MP4, 1080×1920) + 포스터 JPG 5장 (v2 리뉴얼)
│   │   ├── namdong.mp4 · namdong-poster.jpg   인천 남동구 — 깨진 고층 유리 · 로프 당일 교체 (긴급 사례형)
│   │   ├── bucheon.mp4 · bucheon-poster.jpg   부천 — 겨울 외풍·결로 잡는 KCC 베란다 샷시
│   │   ├── siheung.mp4 · siheung-poster.jpg   시흥 — 영림 터닝도어 · 미스트 유리 시공
│   │   ├── gangseo.mp4 · gangseo-poster.jpg   서울 강서구 — 견적 전 사진 3장 찍는 법 (꿀팁)
│   │   └── comic.mp4 · comic-poster.jpg       만화 컷 트렌드 — 유리 깨진 날, 사진 1장으로 해결! (일러스트 4컷+작업순서)
│   └── work/                               실제 시공 현장 사진 16장 (갤러리 · 블로그 글에 사용, 901px 폭 JPEG q83)
│       ├── sash-living-3panel-sunny.jpg   햇살 드는 거실 3짝 발코니 샷시 (대표)
│       ├── sash-living-double-window.jpg  아파트 거실 베란다 이중창 샷시
│       ├── turning-door-yeonglim.jpg      영림 터닝도어 (유리 단열 중문)
│       ├── glass-rope-replace-shattered.jpg  고층 파손 복층유리 로프 외벽 교체
│       ├── sash-balcony-sliding.jpg       베란다 대형 슬라이딩 샷시
│       ├── finish-top-sealant.jpg         샷시 상단 실리콘·우레탄 마감
│       ├── sash-balcony-side.jpg          베란다 샷시 외부 측면
│       ├── glass-rope-cracked.jpg         고층 빌딩 로프 외벽 파손 유리 교체
│       ├── sash-kcc-balcony.jpg           KCC 창호 발코니 샷시 연속 시공
│       ├── glass-rope-removal.jpg         고층 로프 파손 유리 철거·교체
│       ├── sash-mist-3panel-wide.jpg      넓은 불투명 3분할 샷시 (영림)
│       ├── sash-kcc-living-room.jpg       KCC 창호 거실·방 샷시 설치
│       ├── sash-sky-lift.jpg              고층 스카이차 샷시 양중·설치
│       ├── sash-mist-window.jpg           실내 미스트 샷시 시공 완료
│       ├── sash-removal-frame-ready.jpg   기존 창호 철거 후 새 샷시 프레임 준비
│       └── sash-material-level.jpg        샷시 자재·수평계 시공 현장
└── blog/
    ├── index.html                          블로그 목록
    ├── blog.css                            블로그 목록·글 상세 스타일
    ├── posts.json                          블로그 글 목록 데이터 (새 글 추가 시 여기에 등록)
    └── window-sash-glass-check-guide.html  샘플 글 1편 (실제 시공 사진 4장 포함)
```

## 외부 주소 설정 (script.js 맨 위)

```js
const NAVER_BLOG_URL = "";                                        // 예: "https://blog.naver.com/아이디"
const KAKAO_OPENCHAT_URL = "https://open.kakao.com/o/sNgCnI2i";   // 카카오톡 오픈채팅 (연결됨)
```

- **NAVER_BLOG_URL**: 값을 넣으면 앞면의 `시공 정보 · 블로그 바로가기` 위젯(최신 글 카드·전체 보기)과 `블로그 전체 보기` 버튼이 해당 네이버 블로그로 연결됩니다. 빈 값이면 자체 블로그(`blog/index.html`)로 연결됩니다.
- **KAKAO_OPENCHAT_URL**: 현재 `https://open.kakao.com/o/sNgCnI2i` 로 연결되어 있습니다. 모든 카카오 진입점(데스크톱 우측 하단 플로팅, 모바일 하단 바, 앞면 빠른 연결 카드, 문의 버튼, 블로그 글 문의 버튼)이 이 주소를 새 탭(`target="_blank" rel="noopener noreferrer"`)으로 엽니다. 정적 HTML의 `href`에도 같은 주소가 들어 있습니다. 빈 값으로 바꾸면 "연결 준비 중" 안내 모달(전화 바로 걸기 버튼 포함)이 뜹니다.

## 앞면 위젯

- **블로그 위젯**: 히어로 아래 겹침 카드. `blog/posts.json`의 첫 번째 글(최신 글)이 표시되고 클릭 시 해당 글로 이동합니다.
- **카카오 오픈채팅 위젯**: 같은 카드 옆의 노란색 카드 + 데스크톱 우측 하단 플로팅 버튼 + 모바일 하단 바(`전화 상담 · 문자 문의 · 카카오 오픈채팅`).
- **실제 시공 현장 갤러리** (`#gallery`): 16장. 분류(`전체 · 샷시 교체 · 고층·로프 유리 교체 · 터닝도어·마감`) 필터 + 클릭 시 라이트박스(좌우 버튼, 키보드 ←/→/Esc, 모바일 스와이프, 닫기).
- **시공 영상 위젯** (`#shorts`): 세로형 숏폼 영상 5편(인천 남동구 · 부천 · 시흥 · 서울 강서구 · 만화 컷). 자동재생 없이 `controls` 재생 버튼으로 소리와 함께 재생되며, 한 편을 재생하면 다른 영상은 자동으로 정지합니다. 데스크톱은 3+2 가운데 정렬(1줄 3장, 2줄 2장), 태블릿 2열(마지막 1편 가운데), 모바일은 가로 스크롤 스냅. 영상 교체 시 `assets/shorts/` 의 파일명·포스터와 `index.html` 의 `#shorts` 카드만 바꾸면 됩니다. (YouTube 임베드로 교체할 경우 각 `.shorts-frame` 안의 `<video>` 를 `<iframe>` 으로 바꾸면 됩니다.)

## 도메인 (반영 완료)

실제 도메인 `https://samnammaeglass.com/` 를 모든 주소에 반영했습니다. 도메인을 바꿀 때는 아래를 일괄 교체하세요.

- `index.html` · `blog/index.html` · `blog/window-sash-glass-check-guide.html` 의 `canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD의 `url` / `@id` / `image`
- `blog/posts.json` 의 `baseUrl`
- `sitemap.xml` 의 `<loc>`, `robots.txt` 의 `Sitemap`

## 새 블로그 글 추가하기

1. `blog/` 폴더에 새 HTML 글을 만듭니다. (기존 `window-sash-glass-check-guide.html` 을 복사해 내용 교체)
2. `blog/posts.json` 의 `posts` 배열 맨 앞에 새 글 정보를 추가합니다. (첫 번째 항목이 앞면 블로그 위젯의 "최신 글"로 표시됩니다.)
3. `script.js` 의 `FALLBACK_POSTS` 도 같은 내용으로 맞춰 둡니다. (file:// 로 직접 열 때 대비용)
4. `sitemap.xml` 에 새 글 주소를 추가합니다.

## 사진 교체·추가 시

- 사진은 `assets/work/` 에 두고 `width`/`height`(원본 비율)를 함께 적습니다. 갤러리는 `index.html` 의 `#gallery-grid` 안 `.gallery-item` 버튼을 복사해 `data-cat`(sash·glass·door), `data-caption`, `data-cat-label`, `alt`만 바꾸면 필터·라이트박스가 자동으로 동작합니다. 필터 개수(`chip-count`)와 `#gallery-shown` 은 수정이 필요합니다.
- 세로 사진(대부분 901×1600)은 카드에서 `object-fit: cover`로 잘려 보이므로, `img`의 `style="object-position:center 55%"` 같은 값으로 보여줄 위치를 조정할 수 있습니다.

## Cloudflare Pages 업로드 메모

- Cloudflare 대시보드 → Workers & Pages → Create → Pages → **Direct Upload** 로 이 폴더를 그대로 업로드하면 됩니다. (Framework preset: None, Build command: 없음, Output directory: 이 폴더)
- 커스텀 도메인은 Cloudflare Pages 프로젝트 → Custom domains 에서 연결합니다.
