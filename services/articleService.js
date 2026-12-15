// api 함수 불러오기
import { api } from "../api.js";

//게시글 목록 조회 / 함수선언 및 매개변수 기본값 설정
export async function getArticleList(page = 1, pageSize = 10, keyword = "") {
  // 매개변수 url조회 조건 변환
  const params = new URLSearchParams({
    page,
    pageSize,
    keyword,
  });
  // api 함수호출 "/articles?page=1&pageSize=10&keyword=" 엔드포인트 설정
  return await api(`/articles?${params}`, {
    // 요청 할 매서드 설정
    method: "GET",
  });
}

// 게시글 상세 조회 함수선언 및 id 매개변수 설정
export async function getArticle(id) {
  // api 함수 호출 및 경로와 id 전달
  return await api(`/articles/${id}`, {
    // 요청 할 매서드 설정
    method: "GET",
  });
}

// 게시글 생성  = 함수선언
export async function createArticle(title, content, image) {
  // api 함수 호출 및 요청 경로 옵션 설정
  return await api("/articles", {
    // 요청 메서드 설정
    method: "POST",
    // 서버에 전달할 데이터를 JSON 문자열로 변환
    body: JSON.stringify({
      title,
      content,
      image,
    }),
  });
}
// 게시글 수정 = 함수선언
export async function patchArticle(id, data) {
  // api 함수 호출 및 경로 설정
  return await api(`/articles/${id}`, {
    // 요청 매서드 설정
    method: "PATCH",
    // 서버에 전달할 데이터를 JSON 문자열로 변환
    body: JSON.stringify(data),
  });
}

// 게시글 삭제 = 함수선언
export async function deleteArticle(id) {
  // api 함수 호출 및 경로 설정
  return await api(`/articles/${id}`, {
    //  서버에 전달할 데이터 JSON 문자열로 변환
    method: "DELETE",
  });
}
