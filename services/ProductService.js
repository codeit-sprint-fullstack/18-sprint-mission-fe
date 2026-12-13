import { api } from '../api.js';

export const getProductList = async (params = {}) => {
  const { page = 1, pageSize = 10, orderBy = 'recent', keyword } = params;
  const searchParams = new URLSearchParams({
    page,
    pageSize,
    orderBy,
    ...(keyword && { keyword }),
  });

  return await api.get(`/products?${searchParams}`);
};

export const getProduct = async (productId) => {
  return await api.get(`/products/${productId}`);
};

export const createProduct = async (data) => {
  const { name, description, price, tags, images } = data;
  return await api.post(`/products`, {
    name,
    description,
    price,
    tags,
    images,
  });
};

export const patchProduct = async (productId, data) => {
  return await api.patch(`/products/${productId}`, data);
};

export const deleteProduct = async (productId) => {
  return await api.delete(`/products/${productId}`);
};
