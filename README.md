# 🐼 판다마켓

중고 거래 서비스 **판다마켓**의 웹 페이지를 HTML/CSS로 구현하고, 자바스크립트로 판다마켓 API를 연동한 프로젝트입니다.

## 📌 프로젝트 소개

- **웹 페이지 구현**: 랜딩 페이지, 로그인, 회원가입 등 화면을 HTML/CSS로 작성했습니다.
- **API 연동**: 게시글(Article)과 상품(Product)의 조회, 등록, 수정, 삭제 함수를 `fetch`로 구현했습니다.
- **코드 구조화**: 반복되는 요청 코드를 공통 함수(`request`)로 분리하고, 기능별로 파일을 나눴습니다.

## 🛠 사용 기술

| 분류            | 기술                    |
| --------------- | ----------------------- |
| 마크업 / 스타일 | HTML5, CSS3             |
| 스크립트        | JavaScript (ES Modules) |
| 통신            | Fetch API               |
| 형상 관리       | Git, GitHub             |

### 📁 폴더 구조

```text
sprint-01/
├── index.html
├── README.md
├── .gitignore
├── html/
│   ├── faq.html
│   ├── items.html
│   ├── login.html
│   ├── privacy.html
│   └── signup.html
├── css/
│   ├── font.css
│   ├── logsign.css
│   ├── reset.css
│   └── style.css
├── js/
│   ├── api.js
│   ├── main.js
│   └── services/
│       ├── ArticleService.js
│       └── ProductService.js
└── image/
```

## 📅 진행 현황

| 미션       | 내용                                                                                  | 상태    |
| ---------- | ------------------------------------------------------------------------------------- | ------- |
| 스프린트 1 | 랜딩 페이지(`index.html`) 작성, HTML/CSS 파일 Netlify 배포                            | ✅ 완료 |
| 스프린트 2 | 로그인(`login.html`), 회원가입(`signup.html`) 페이지 작성, GitHub PR 및 코드리뷰 요청 | ✅ 완료 |
| 스프린트 3 | `fetch`로 Article, Product API 연동 (CRUD), ES 모듈(`import`/`export`)로 파일 분리    | ✅ 완료 |
