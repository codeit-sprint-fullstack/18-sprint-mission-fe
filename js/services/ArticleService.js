import { request } from "../api";
// Article API 관련 함수
// .then() 메서드를 이용하여 비동기 처리 /.catch() 를 이용하여 오류 처리 -> async 로 수정 -> 리팩터링

export const BASE_URL = "https://panda-market-api-crud.vercel.app";
// GET -  getArticleList(): page, pageSize, keyword 쿼리 파라미터 이용
// export function getArticleList({ page = 1, pageSize = 10, keyword = "" } = {}) {
//   const query = new URLSearchParams({ page, pageSize, keyword });
//   return fetch(`${BASE_URL}/articles?${query}`)
//     .then((res) => {
//       if (!res.ok) throw new Error(`Http 에러 발생!: 상태코드 ${res.status}`);
//       return res.json();
//     })
//     .catch((error) => {
//       console.error(error.message);
//     });
// }

export async function getArticleList({
  page = 1,
  pageSize = 10,
  keyword = "",
} = {}) {
  const query = new URLSearchParams({ page, pageSize, keyword });
  try {
    const res = await fetch(`${BASE_URL}/articles?${query}`);
    if (!res.ok) throw new Error(`Http 에러 발생!: 상태코드 ${res.status}`);
    return await res.json();
  } catch (error) {
    console.error(error.message);
    throw error;
  }
}
// GET
export async function getArticle(id) {
  try {
    const res = await fetch(`${BASE_URL}/articles/${id}`);
    if (!res.ok) throw new Error(`Http 에러 발생!: 상태코드 ${res.status}`);
    return await res.json();
  } catch (error) {
    console.error(error.message);
    throw error;
  }
}

// POST - request body에 title, content, image 를 포함
// export function createArticle({ title, content, image }) {
//   return fetch(`${BASE_URL}/articles`, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({ title, content, image }),
//   })
//     .then((res) => {
//       if (!res.ok) throw new Error(`Http 에러 발생!: 상태코드 ${res.status}`);
//       return res.json();
//     })
//     .catch((error) => {
//       console.error(error.message);
//     });
// }
export async function createArticle({ title, content, image }) {
  try {
    const res = await fetch(`${BASE_URL}/articles`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, content, image }),
    });
    if (!res.ok) throw new Error(`Http 에러 발생!: 상태코드 ${res.status}`);
    return await res.json();
  } catch (error) {
    console.error(error.message);
    throw error;
  }
}
// PATCH
// export function patchArticle(id, articleData) {
//   return fetch(`${BASE_URL}/articles/${id}`, {
//     method: "PATCH",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify(articleData),
//   })
//     .then((res) => {
//       if (!res.ok) throw new Error(`Http 에러 발생!: 상태코드 ${res.status}`);
//       return res.json();
//     })
//     .catch((error) => {
//       console.error(error.message);
//     });
// }
export async function patchArticle(id, articleData) {
  try {
    const res = await fetch(`${BASE_URL}/articles/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(articleData),
    });
    if (!res.ok) throw new Error(`Http 에러 발생!: 상태코드 ${res.status}`);
    return await res.json();
  } catch (error) {
    console.error(error.message);
    throw error;
  }
}

// DELETE
// export function deleteArticle(id) {
//   return fetch(`${BASE_URL}/articles/${id}`, {
//     method: "DELETE",
//   })
//     .then((res) => {
//       if (!res.ok) throw new Error(`Http 에러 발생!: 상태코드 ${res.status}`);
//       return res.status === 204 ? null : res.json();
//     })
//     .catch((error) => {
//       console.error(error.message);
//     });
// }
export async function deleteArticle(id) {
  try {
    const res = await fetch(`${BASE_URL}/articles/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error(`Http 에러 발생!: 상태코드 ${res.status}`);
    return res.status === 204 ? null : await res.json();
  } catch (error) {
    console.error(error.message);
    throw error;
  }
}
