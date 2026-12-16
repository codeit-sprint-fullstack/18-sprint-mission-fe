const BASE_URL = "https://panda-market-api-crud.vercel.app";

// 스프린트 미션: async/await + try/catch
export const getProductList = async (
  page = "1",
  pageSize = "10",
  keyword = "",
) => {
  try {
    const searchParams = new URLSearchParams({ page, pageSize, keyword });
    const response = await fetch(
      `${BASE_URL}/products?${searchParams.toString()}`,
    );
    if (!response.ok) {
      throw new Error(`HTTP 에러! 상태: ${response.status}`);
    }
    const productList = await response.json();
    return productList;
  } catch (error) {
    console.error("상품 목록 조회 실패:", error.message);
  }
};

export const getProduct = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/products/${id}`);
    if (!response.ok) {
      throw new Error(`HTTP 에러! 상태: ${response.status}`);
    }
    const product = await response.json();
    return product;
  } catch (error) {
    console.error("상품 조회 실패:", error.message);
  }
};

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
      throw new Error(`HTTP 에러! 상태: ${response.status}`);
    }
    const createdProduct = await response.json();
    return createdProduct;
  } catch (error) {
    console.error("상품 생성 실패:", error.message);
  }
};

export const patchProduct = async (id, patchData) => {
  try {
    const response = await fetch(`${BASE_URL}/products/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(patchData),
    });
    if (!response.ok) {
      throw new Error(`HTTP 에러! 상태: ${response.status}`);
    }
    const patchedProduct = await response.json();
    return patchedProduct;
  } catch (error) {
    console.error("상품 수정 실패:", error.message);
  }
};

export const deleteProduct = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/products/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error(`HTTP 에러! 상태: ${response.status}`);
    }
    if (response.status === 204) return null;
    const deletedProduct = await response.json();
    return deletedProduct;
  } catch (error) {
    console.error("상품 삭제 실패:", error.message);
  }
};
