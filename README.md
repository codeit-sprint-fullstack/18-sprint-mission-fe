# 판다마켓 (Panda Market)

## 프로젝트 소개

판다마켓의 랜딩, 로그인, 회원가입 페이지를 구현하고, REST API를 활용해 상품과 게시글의 CRUD(Create, Read, Update, Delete) 기능을 JavaScript 함수로 구현한 프로젝트입니다.

## 개발 환경

- HTML5
- CSS3
- JavaScript (ES Modules)
- Node.js
- REST API (`fetch`)
- Visual Studio Code

## 협업 및 버전 관리

- **Git**: 소스 코드 버전 관리
- **GitHub**: 원격 저장소 및 코드 공유
- **Branch**: 개인 작업 브랜치에서 개발
- **Commit**: 작업 내용을 단위별로 기록
- **Pull Request**: 작업 결과를 원본 저장소에 제출

## 작업 브랜치

- `basic-차주민`

## 배포

- Netlify를 이용한 웹 페이지 배포

## 배포 주소

[판다마켓 배포 페이지](https://codeitsprintmission2cjm.netlify.app/)

## 주요 기능

### 페이지 (미션 1, 2)

- 랜딩 페이지
- 로그인 / 회원가입 페이지
- SNS 로그인 링크 연결
- 입력 필드 Focus 스타일 적용
- 비밀번호 표시 및 숨김 아이콘 UI

### Article API (미션 3)

- 게시글 목록 조회 (`page`, `pageSize`, `keyword` 쿼리 파라미터 사용)
- 게시글 상세 조회, 등록, 수정, 삭제
- `.then()` / `.catch()` 방식으로 비동기 및 오류 처리

### Product API (미션 3)

- 상품 목록 조회 (`page`, `pageSize`, `keyword` 쿼리 파라미터 사용)
- 상품 상세 조회, 등록, 수정, 삭제
- `async/await`, `try/catch` 방식으로 비동기 및 오류 처리

### 공통

- 응답 상태 코드가 2XX가 아닐 경우 상태 코드를 포함한 에러 메시지를 콘솔에 출력
- 반복되는 요청/에러 처리 로직을 `api.js`의 공통 함수로 분리

## 프로젝트 구조

```text
codeitsprint/
├── js/
│   ├── main.js
│   ├── api.js
│   └── services/
│       ├── ArticleService.js
│       └── ProductService.js
├── css/
├── html/
├── img/
├── index.html
├── package.json
└── README.md
```

### 주요 파일 설명

- `main.js`: 각 API 함수를 실행해 CRUD 동작과 에러 케이스를 확인
- `api.js`: `BASE_URL`과 공통 요청 함수(`requestWithThen`, `requestWithAwait`, `jsonOptions`)
- `ArticleService.js`: 게시글 관련 API 함수
- `ProductService.js`: 상품 관련 API 함수
- `package.json`: 프로젝트 설정 (`"type": "module"`)
- `index.html`: 랜딩 페이지

## 실행 방법

```bash
node js/main.js
```

게시글과 상품의 생성 → 조회 → 수정 → 삭제 과정과, 존재하지 않는 id를 조회했을 때의 404 에러 처리가 콘솔에 출력됩니다.

## 기술적 특징

- API 요청 로직과 서비스 로직을 분리하여 재사용성과 유지보수성 향상
- JavaScript 모듈(`import` / `export`)을 활용한 기능별 코드 구성
- Article은 `.then/.catch`, Product는 `async/await`와 `try/catch`로 각각 비동기 처리
- CSS 변수를 활용한 주요 색상 관리
- Google Analytics를 활용한 방문자 수 확인

## 참고

- 본 프로젝트는 Codeit Sprint Mission을 기반으로 진행합니다.
- API 명세와 제공된 Figma 디자인을 참고하여 구현합니다.
