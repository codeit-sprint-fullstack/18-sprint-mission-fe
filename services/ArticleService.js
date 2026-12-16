const BASE_URL = "https://panda-market-api-crud.vercel.app";

// 스프린트 미션: fetch + .catch()
export const getArticleList = (page = "1", pageSize = "10", keyword = "") => {
  const searchParams = new URLSearchParams({ page, pageSize, keyword });

  return fetch(`${BASE_URL}/articles?${searchParams.toString()}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP 에러! 상태: ${response.status}`);
      }
      return response.json();
    })
    .catch((error) => {
      console.error("게시물 목록 조회 실패:", error.message);
    });
};

export const getArticle = (id) => {
  return fetch(`${BASE_URL}/articles/${id}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP 에러! 상태: ${response.status}`);
      }
      return response.json();
    })
    .catch((error) => {
      console.error("게시물 조회 실패:", error.message);
    });
};

export const createArticle = ({ title, content, image }) => {
  return fetch(`${BASE_URL}/articles`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title, content, image }),
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP 에러! 상태: ${response.status}`);
      }
      return response.json();
    })
    .catch((error) => {
      console.error("게시물 생성 실패:", error.message);
    });
};

export const patchArticle = (id, patchData) => {
  return fetch(`${BASE_URL}/articles/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(patchData),
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP 에러! 상태: ${response.status}`);
      }
      return response.json();
    })
    .catch((error) => {
      console.error("게시물 수정 실패:", error.message);
    });
};

export const deleteArticle = (id) => {
  return fetch(`${BASE_URL}/articles/${id}`, {
    method: "DELETE",
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP 에러! 상태: ${response.status}`);
      }
      if (response.status === 204) return null;
      return response.json();
    })
    .catch((error) => {
      console.error("게시물 삭제 실패:", error.message);
    });
};
