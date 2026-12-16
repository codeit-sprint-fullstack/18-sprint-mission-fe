import api from "../api.js";
import { validateArticle } from "../validations/articleValidation.js";

// 게시글 리스트 조회
export const getArticleList = async (
  params = { page: 1, pageSize: 10, keykord: "" },
) => {
  const searchParams = new URLSearchParams(params);

  return await api.get(
    `/articles${searchParams.size > 0 ? "?" + searchParams : ""}`,
  );
};

// 게시글 조회
export const getArticle = async (articleId) => {
  return await api.get(`/articles/${articleId}`);
};

// 게시글 생성
export const createArticle = async (newArticle) => {
  if (!validateArticle(newArticle)) {
    throw new Error("입력 데이터가 없습니다.");
  }

  return await api.post(`/articles`, newArticle);
};

// 게시글 수정
export const patchArticle = async (updatedArticle) => {
  if (!validateArticle(updatedArticle)) {
    throw new Error("입력 데이터가 없습니다.");
  }

  const { id: articleId, ...updated } = updatedArticle;

  return await api.patch(`/articles/${articleId}`, updated);
};

// 게시글 삭제
export const deleteArticle = async (articleId) => {
  return await api.delete(`/articles/${articleId}`);
};
