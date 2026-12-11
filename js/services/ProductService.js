import { BASE_URL } from "./ArticleService";
import { request } from "./api.js";
// Product API 관련 함수
// async/await 을 이용하여 비동기 처리, try/catch 를 이용하여 오류 처리

// GET - getProductList() - page, pageSize, keyword 쿼리 파라미터 이용
export async function getProductList({
  page = 1,
  pageSize = 10,
  keyword = "",
} = {}) {
  const query = new URLSearchParams({ page, pageSize, keyword });
  try {
    const res = await fetch(`${BASE_URL}/products?${query}`);
    if (!res.ok) throw new Error(`Http 에러 발생!: 상태코드 ${res.status}`);
    return await res.json();
  } catch (error) {
    console.error(error.message);
    throw error;
  }
}
// GET
export async function getProduct(id) {
  try {
    const res = await fetch(`${BASE_URL}/products/${id}`);
    if (!res.ok) throw new Error(`Http 에러 발생!: 상태코드 ${res.status}`);
    return await res.json();
  } catch (error) {
    console.error(error.message);
    throw error;
  }
}
// POST - request body에 name, description, price, tags, images 를 포함
export async function createProduct({
  name,
  description,
  price,
  tags,
  images,
}) {
  try {
    const res = await fetch(`${BASE_URL}/products`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, description, price, tags, images }),
    });
    if (!res.ok) throw new Error(`Http 에러 발생!: 상태코드 ${res.status}`);
    return await res.json();
  } catch (error) {
    console.error(error.message);
    throw error;
  }
}
// PATCH
export async function patchProduct(id, productData) {
  try {
    const res = await fetch(`${BASE_URL}/products/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(productData),
    });
    if (!res.ok) throw new Error(`Http 에러 발생!: 상태코드 ${res.status}`);
    return await res.json();
  } catch (error) {
    console.error(error.message);
    throw error;
  }
}
// DELETE
export async function deleteProduct(id) {
  try {
    const res = await fetch(`${BASE_URL}/products/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error(`Http 에러 발생!: 상태코드 ${res.status}`);
    return res.status === 204 ? null : await res.json();
  } catch (error) {
    console.error(error.message);
    throw error;
  }
}
