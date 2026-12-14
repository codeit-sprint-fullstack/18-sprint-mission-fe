const BASE_URL = "https://panda-market-api-crud.vercel.app";

export async function GetProductList(page = 1, pageSize = 10, keyword = "") {
  try {
    const params = new URLSearchParams({
      page,
      pageSize,
      keyword,
    });
    const response = await fetch(`${BASE_URL}/product?${params}`, {
      method: "GET",
    });
    if (!response.ok) {
      throw new error(`HTTP error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(error.message);
  }
}

export async function GetProduct(id) {
  try {
    const response = await fetch(`${BASE_URL}/products/${id}`, {
      method: "GET",
    });
    if (!response.ok) {
      throw new error(`HTTP error: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error(error.message);
  }
}

export async function createProduct(name, description, price, tags, images) {
  try {
    const response = await fetch(`${BASE_URL}/products`, {
      method: "POST",
      headers: {
        "content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        description,
        price,
        tags,
        images,
      }),
    });
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error(error.message);
  }
}
export async function patchProduct(id, data) {
  try {
    const response = await fetch(`${BASE_URL}/products/${id}`, {
      method: "PATCH",
      headers: {
        "content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error(error.message);
  }
}

export async function deleteProduct(id) {
  try {
    const response = await fetch(`${BASE_URL}/products/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    console.log("상품 삭제 완료");
  } catch (error) {
    console.error(error.message);
  }
}
