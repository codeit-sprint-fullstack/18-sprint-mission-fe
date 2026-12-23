import { api } from "../api.js";

export const getProductList = async (
  page = "1",
  pageSize = "10",
  keyword = "",
) => {
  return api.get(
    `/products?page=${page}&pageSize=${pageSize}&keyword=${keyword}`,
  );
};

export const getProduct = async (id) => {
  return api.get(`/products/${id}`);
};

export const createProduct = async ({
  name,
  description,
  price,
  tags,
  images,
}) => {
  return api.post("/products", { name, description, price, tags, images });
};

export const patchProduct = async (id, patchData) => {
  return api.patch(`/products/${id}`, patchData);
};

export const deleteProduct = async (id) => {
  return api.delete(`/products/${id}`);
};
