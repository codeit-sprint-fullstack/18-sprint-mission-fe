import { api } from './api.js';

const PRODUCT_ENDPOINT = '/products';

export const getProductList = async (params = {}) => {
  const { page = 1, pageSize = 10, orderBy = 'recent', keyword } = params;
  const searchParams = new URLSearchParams({
    page,
    pageSize,
    orderBy,
    ...(keyword && { keyword }),
  });

  return await api.get(`${PRODUCT_ENDPOINT}?${searchParams}`);
};

export const getProduct = async (productId) => {
  return await api.get(`${PRODUCT_ENDPOINT}/${productId}`);
};

export const createProduct = async (data) => {
  const { name, description, price, tags, images } = data;
  return await api.post(`${PRODUCT_ENDPOINT}`, {
    name,
    description,
    price,
    tags,
    images,
  });
};

export const patchProduct = async (productId, data) => {
  return await api.patch(`${PRODUCT_ENDPOINT}/${productId}`, data);
};

export const deleteProduct = async (productId) => {
  return await api.delete(`${PRODUCT_ENDPOINT}/${productId}`);
};
