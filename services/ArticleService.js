import { api } from "../api.js";

export const getArticleList = async (
  page = "1",
  pageSize = "10",
  keyword = "",
) => {
  return api.get(
    `/articles?page=${page}&pageSize=${pageSize}&keyword=${keyword}`,
  );
};

export const getArticle = async (id) => {
  return api.get(`/articles/${id}`);
};

export const createArticle = async ({ title, content, image }) => {
  return api.post("/articles", { title, content, image });
};

export const patchArticle = async (id, patchData) => {
  return api.patch(`/articles/${id}`, patchData);
};

export const deleteArticle = async (id) => {
  return api.delete(`/articles/${id}`);
};
