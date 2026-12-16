import api from "../api.js";
import { validateProduct } from "../validations/productValidation.js";

// 상품리스트 조회
export const getProductList = async (
  params = { page: 1, pageSize: 10, keykord: "" },
) => {
  const searchParams = new URLSearchParams(params);

  return await api.get(
    `/products${searchParams.size > 0 ? "?" + searchParams : ""}`,
  );
};

// 상품 조회
export const getProduct = async (productId) => {
  return await api.get(`/products/${productId}`);
};

// 상품 등록
export const createProduct = async (newProduct) => {
  if (!validateProduct(newProduct)) {
    throw new Error("잘못된 상품 데이터 형식입니다");
  }

  return await api.post(`/products`, newProduct);
};

// 상품 수정
export const patchProduct = async (updatedProduct) => {
  if (!validateProduct(updatedProduct)) {
    throw new Error("잘못된 상품 데이터 형식입니다.");
  }

  const { id: productId, ...updated } = updatedProduct;

  return await api.patch(`/products/${productId}`, updated);
};

// 상품 제거
export const deleteProduct = async (productId) => {
  return await api.delete(`/products/${productId}`);
};
