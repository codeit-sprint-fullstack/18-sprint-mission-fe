# 판다마켓

중고 상품을 거래하는 판다마켓 웹 페이지입니다. 코드잇 스프린트 미션으로 만들고 있습니다.

- 미션 1·2 (HTML, CSS, JavaScript): [`basic-박은정` 브랜치](https://github.com/codeit-sprint-fullstack/18-sprint-mission-fe/tree/basic-박은정)
- 미션 4·5 (React): [`react-박은정` 브랜치](https://github.com/codeit-sprint-fullstack/18-sprint-mission-fe/tree/react-박은정)

## 실행 방법

```bash
npm install
npm run dev
```

## 1️⃣ 스프린트 미션 1

랜딩 페이지 · [배포 주소](https://sprint1-261117.netlify.app/) · [PR](https://github.com/codeit-sprint-fullstack/18-sprint-mission-fe/pull/6)

### 기본

- [x] React 같은 UI 라이브러리 없이 HTML, CSS로 구현
- [x] PC 사이즈 디자인에 맞춘 랜딩 페이지 (`/`), title은 「판다마켓」
- [x] Netlify 배포
- [x] 로고를 누르면 루트 페이지(`/`)로 이동
- [x] 「로그인」 버튼은 `/login`, 「구경하러 가기」 버튼은 `/items`로 이동 (빈 페이지)
- [x] 「Privacy Policy」는 `/privacy`, 「FAQ」는 `/faq`로 이동 (빈 페이지)
- [x] 페이스북·트위터·유튜브·인스타그램 아이콘을 누르면 각 홈페이지가 새 창으로 열림
- [x] 스크롤해도 위에 고정되는 상단 네비게이션 바
- [x] 1920px 이상에서는 배경이 너비를 채우고 내용은 가운데 정렬
- [x] 1920px보다 좁으면 네비게이션 바와 푸터의 양옆 여백 200px 유지
- [x] 누를 수 있는 요소에 `cursor: pointer` 적용

### 심화

- [x] `reset.css` 설정
- [x] 브라우저 글자 크기 설정에 따라 글자·간격·요소 크기가 함께 바뀌도록 `rem` 단위로 작성

## 2️⃣ 스프린트 미션 2

로그인·회원가입 페이지 · [배포 주소](https://pandamarket-eunjeong.netlify.app/) · [PR](https://github.com/codeit-sprint-fullstack/18-sprint-mission-fe/pull/7)

### 기본

- [x] 저장소 fork, 본인 브랜치에 업로드, PR 제출
- [x] README 작성, Netlify 배포
- [x] 로그인 페이지(`/login`)와 회원가입 페이지(`/signup`) 화면
- [x] 로고를 누르면 루트 페이지(`/`)로 이동
- [x] 구글 아이콘은 `https://www.google.com/`, 카카오 아이콘은 `https://www.kakaocorp.com/page/`로 이동
- [x] 입력창을 선택하면 테두리 색상 `#3692FF`, 선택을 풀면 테두리 없음
- [x] 로그인 페이지의 「회원가입」은 `/signup`, 회원가입 페이지의 「로그인」은 `/login`으로 이동

### 심화

- [x] 팔레트 색상을 CSS 변수로 등록해 사용
- [x] 구글 애널리틱스 설정
- [x] 비밀번호·비밀번호 확인 입력창 오른쪽에 눈 모양 아이콘 추가

### 요구사항 외에 추가로 한 것

- [x] 눈 모양 아이콘을 누르면 비밀번호 보기·숨기기 전환

## 4️⃣ 스프린트 미션 4

중고마켓 페이지 (React, Vite, [판다마켓 API](https://panda-market-api.vercel.app/docs/))

### 화면

| PC (1920px) | 태블릿 (744px) | 모바일 (375px) |
| :---------: | :------------: | :------------: |
| <img src="./screenshots/pc.png" alt="PC 화면. 베스트 상품 4개, 전체 상품 10개" width="480" /> | <img src="./screenshots/tablet.png" alt="태블릿 화면. 베스트 상품 2개, 전체 상품 6개" width="240" /> | <img src="./screenshots/mobile.png" alt="모바일 화면. 베스트 상품 1개, 전체 상품 4개" width="140" /> |

### 기본

- [x] React 사용
- [x] PC·태블릿·모바일 디자인에 맞춘 중고마켓 페이지, 주소는 `/`
- [x] 상단 네비게이션 바와 푸터는 랜딩 페이지와 동일한 스타일
- [x] `GET /products`로 상품 목록 조회
- [x] 상품 목록 페이지네이션
- [x] 드롭다운으로 최신순·좋아요순 정렬
- [x] 상품 목록 검색
- [x] 베스트 상품은 정렬 기준 `favorite`으로 조회

### 심화

- [x] 카드 반응형 (베스트 4·2·1열, 전체 5·3·2열)
- [x] 화면 크기에 맞춰 서버에 보내는 `pageSize` 바꾸기 (전체 10·6·4개, 베스트 4·2·1개)
- [x] 커스텀 hook 만들어 활용하기 (`useProducts`, `useDevice`)

### 요구사항 외에 추가로 한 것

- [x] 불러오는 중·실패·검색 결과 없음 안내 문구
- [x] 이미지가 없거나 열리지 않는 상품은 빈 이미지로 표시
- [x] 정렬이나 검색을 바꾸면 1페이지로 이동
- [x] 페이지를 빠르게 넘길 때 늦게 도착한 이전 응답 무시
- [x] 화면 크기가 바뀌어도 보던 상품이 있는 페이지로 이동
- [x] 컴포넌트 분리 (Header, Footer, ProductSection, ProductItem, Pagination)

## 5️⃣ 스프린트 미션 5

랜딩·중고마켓·상품 등록 페이지 (React Router, 직접 만든 Express API)

- 백엔드 저장소 PR: https://github.com/codeit-sprint-fullstack/18-sprint-mission-be/pull/1
- API 배포 주소: https://eunjeong-sprint-be.onrender.com (무료 서버라 첫 응답이 늦을 수 있습니다)

### 화면

상품 등록 페이지 (`/registration`)

| PC (1920px) | 태블릿 (744px) | 모바일 (375px) |
| :---------: | :------------: | :------------: |
| <img src="./screenshots/sprint5-pc.png" alt="PC 상품 등록 화면. 입력칸 4개와 태그 칩 2개" width="480" /> | <img src="./screenshots/sprint5-tablet.png" alt="태블릿 상품 등록 화면" width="240" /> | <img src="./screenshots/sprint5-mobile.png" alt="모바일 상품 등록 화면" width="140" /> |

### 기본

랜딩 페이지

- [x] HTML과 CSS로 만든 랜딩 페이지를 React로 옮김
- [x] 랜딩 페이지 주소는 `/`

중고마켓 페이지

- [x] 중고마켓 페이지 주소는 `/items`
- [x] 주소가 `/items`일 때 상단 네비게이션 바의 「중고마켓」 색상은 `#3692FF`
- [x] 판매 중인 상품은 직접 만든 `GET /products`로 조회 (`offset`, `limit`, `keyword`)
  - [x] 좋아요순 정렬 제외
  - [x] 사진은 프론트엔드에서 기본 이미지로 표시
  - [x] 베스트 상품 목록 제외
- [x] 「상품 등록하기」 버튼을 누르면 `/registration`으로 이동

상품 등록 페이지

- [x] PC·태블릿·모바일 디자인에 맞춘 상품 등록 페이지
- [x] 상품 등록 페이지 주소는 `/registration`
- [x] 직접 만든 `POST /products`로 상품 등록
- [x] 등록에 성공하면 해당 상품 상세 페이지(`/items/:id`, 빈 페이지)로 이동

### 심화

- [x] 입력칸에 빈 값이 있으면 「등록」 버튼 비활성화
- [x] 태그를 입력하고 Enter를 누르면 칩으로 쌓임
- [x] 유효성 검사 커스텀 hook (`useProductValidation`). 통과하지 못한 입력칸은 빨간 테두리와 빨간 에러 문구 표시
  - 상품명 1자 이상 10자 이내 / 상품 소개 10자 이상 100자 이내 / 판매가격 1자 이상 숫자 / 태그 5글자 이내

### 요구사항 외에 추가로 한 것

- [x] 판매가격 칸은 숫자만 입력되고, 입력을 마치면 천 단위 쉼표 표시
- [x] 서버로 보내는 동안 「등록」 버튼을 잠가 같은 상품이 두 번 등록되지 않게 함
- [x] 같은 태그는 한 번만 쌓이고, 칩의 ✕를 누르면 삭제
- [x] import 경로를 절대경로(`@` = `src`)로 변경
- [x] 페이지·화면 크기 계산을 커스텀 hook `usePage`로 분리
- [x] 랜딩 페이지의 기능 소개 구역을 `FeatureSection` 컴포넌트로 묶음
- [x] 랜딩 페이지를 태블릿·모바일 디자인에 맞춤
