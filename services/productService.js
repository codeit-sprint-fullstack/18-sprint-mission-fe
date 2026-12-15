import { api } from "../api.js";

// 상품 목록 조회
export async function getProductList(page = 1, pageSize = 10, keyword = "") {
  const params = new URLSearchParams({
    page,
    pageSize,
    keyword,
  });
  return await api(`/products?${params}`, {
    method: "GET",
  });
}

// 상품 상세 조회
export async function getProduct(id) {
  return await api(`/products/${id}`, {
    method: "GET",
  });
}
// 상품 생성
export async function createProduct(name, description, price, tags, images) {
  return await api("/products", {
    method: "POST",
    body: JSON.stringify({
      name,
      description,
      price,
      tags,
      images,
    }),
  });
}

// 상품 수정
export async function patchProduct(id, data) {
  return await api(`/products/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

// 상품 삭제
export async function deleteProduct(id) {
  return await api(`/products/${id}`, {
    method: "DELETE",
  });
}
