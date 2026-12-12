import { api } from "../api.js";
/* Product API 관련 함수 
async/await 을 이용하여 비동기 처리, try/catch 를 이용하여 오류 처리 
-> 리팩토링 */

// GET
// page, pageSize, keyword 쿼리 파라미터 이용
export async function getProductList({
  page = 1,
  pageSize = 10,
  keyword = "",
} = {}) {
  return await api.get(`/products`, { page, pageSize, keyword });
}

// GET
export async function getProduct(id) {
  return await api.get(`/products/${id}`);
}

// POST
// request body에 name, description, price, tags, images 를 포함
export async function createProduct({
  name,
  description,
  price,
  tags,
  images,
}) {
  return await api.post(`/products`, {
    name,
    description,
    price,
    tags,
    images,
  });
}

// PATCH
export async function patchProduct(id, data) {
  return await api.patch(`/products/${id}`, data);
}

// DELETE
export async function deleteProduct(id) {
  return await api.delete(`/products/${id}`);
}
