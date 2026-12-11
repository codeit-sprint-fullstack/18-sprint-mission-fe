import { api } from "../api.js";
/* Article API 관련 함수
async/await 을 이용하여 비동기 처리, try/catch 를 이용하여 오류 처리 
-> 리팩토링 */

// GET
// page, pageSize, keyword 쿼리 파라미터 이용

export async function getArticleList({
  page = 1,
  pageSize = 10,
  keyword = "",
} = {}) {
  return await api.get(`/articles`, { page, pageSize, keyword });
}

// GET
export async function getArticle(id) {
  return await api.get(`/articles/${id}`);
}

// POST
// request body에 title, content, image 를 포함
export async function createArticle({ title, content, image }) {
  return await api.post(`/articles`, { title, content, image });
}

// PATCH
export async function patchArticle(id, data) {
  return await api.patch(`/articles/${id}`, data);
}

// DELETE
export async function deleteArticle(id) {
  return await api.delete(`/articles/${id}`);
}
