import { BASE_URL } from "../api.js";

//GET
export const getProductList = async ({
  page = 1,
  pageSize = 10,
  keyword = "",
} = {}) => {
  try {
    const params = new URLSearchParams({
      page,
      pageSize,
    });

    if (keyword) {
      params.append("keyword", keyword);
    }

    const response = await fetch(`${BASE_URL}/products?${params.toString()}`);

    if (!response.ok) {
      throw new Error(`상품 목록 조회 실패: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(error.message);
  }
};

export const getProduct = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/products/${id}`);

    if (!response.ok) {
      throw new Error(`상품 상세 조회 실패: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(error.message);
  }
};

//POST
export const createProduct = async ({
  name,
  description,
  price,
  tags,
  images,
}) => {
  try {
    const response = await fetch(`${BASE_URL}/products`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, description, price, tags, images }),
    });

    if (!response.ok) {
      throw new Error(`상품 생성 실패: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(error.message);
  }
};

//PATCH
export const patchProduct = async (id, data) => {
  try {
    const response = await fetch(`${BASE_URL}/products/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`상품 수정 실패: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(error.message);
  }
};

//DELETE
export const deleteProduct = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/products/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error(`상품 삭제 실패: ${res.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(error.message);
  }
};
