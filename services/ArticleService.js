import { api } from '../api.js';

export const getArticleList = async (params = {}) => {
  const { page = 1, pageSize = 10, orderBy = 'recent', keyword } = params;
  const searchParams = new URLSearchParams({
    page,
    pageSize,
    orderBy,
    ...(keyword && { keyword }),
  });

  return await api.get(`/articles?${searchParams}`);
};

export const getArticle = async (articleId) => {
  return await api.get(`/articles/${articleId}`);
};

export const createArticle = async (data) => {
  const { title, content, image } = data;
  return await api.post(`/articles`, {
    title,
    content,
    image,
  });
};

export const patchArticle = async (articleId, data) => {
  return await api.patch(`/articles/${articleId}`, data);
};

export const deleteArticle = async (articleId) => {
  return await api.delete(`/articles/${articleId}`);
};
