import { requestWithThen, jsonOptions } from "../api.js";

export function getArticleList(
  page = 1,
  pageSize = 10,
  orderBy = "recent",
  keyword = "",
) {
  const params = new URLSearchParams({ page, pageSize, orderBy, keyword });
  return requestWithThen(
    `/articles?${params}`,
    undefined,
    "게시글 목록 조회 실패",
  );
}

export function getArticle(articleId) {
  return requestWithThen(
    `/articles/${articleId}`,
    undefined,
    "게시글 상세 조회 실패",
  );
}

export function createArticle(title, content, image) {
  return requestWithThen(
    "/articles",
    jsonOptions("POST", { title, content, image }),
    "게시글 생성 실패",
  );
}

export function patchArticle(articleId, title, content, image) {
  return requestWithThen(
    `/articles/${articleId}`,
    jsonOptions("PATCH", { title, content, image }),
    "게시글 수정 실패",
  );
}

export function deleteArticle(articleId) {
  return requestWithThen(
    `/articles/${articleId}`,
    { method: "DELETE" },
    "게시글 삭제 실패",
  );
}
