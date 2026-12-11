import { BASE_URL, request } from "../api.js";
// Article API 관련 함수
// .then() 메서드를 이용하여 비동기 처리 /.catch() 를 이용하여 오류 처리 -> async 로 수정 -> 리팩토링
// GET -  getArticleList(): page, pageSize, keyword 쿼리 파라미터 이용

export async function getArticleList({
  page = 1,
  pageSize = 10,
  keyword = "",
} = {}) {
  const query = new URLSearchParams({ page, pageSize, keyword });
  try {
    const res = await fetch(`${BASE_URL}/articles?${query}`);
    if (!res.ok) throw new Error(`Http 에러 발생!: 상태코드 ${res.status}`);
    return await res.json();
  } catch (error) {
    console.error(error.message);
    throw error;
  }
}
// GET

export async function getArticle(id) {
  return await request(`/articles/${id}`);
}

//POST - request body에 title, content, image 를 포함

export async function createArticle({ title, content, image }) {
  try {
    const res = await fetch(`${BASE_URL}/articles`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, content, image }),
    });
    if (!res.ok) throw new Error(`Http 에러 발생!: 상태코드 ${res.status}`);
    return await res.json();
  } catch (error) {
    console.error(error.message);
    throw error;
  }
}

export async function patchArticle(id, articleData) {
  try {
    const res = await fetch(`${BASE_URL}/articles/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(articleData),
    });
    if (!res.ok) throw new Error(`Http 에러 발생!: 상태코드 ${res.status}`);
    return await res.json();
  } catch (error) {
    console.error(error.message);
    throw error;
  }
}

export async function deleteArticle(id) {
  try {
    const res = await fetch(`${BASE_URL}/articles/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error(`Http 에러 발생!: 상태코드 ${res.status}`);
    return res.status === 204 ? null : await res.json();
  } catch (error) {
    console.error(error.message);
    throw error;
  }
}
