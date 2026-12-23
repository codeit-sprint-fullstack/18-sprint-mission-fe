import { BASE_URL } from "../api.js";

//GET
export const getArticleList = ({
  page = 1,
  pageSize = 10,
  keyword = "",
} = {}) => {
  const params = new URLSearchParams({
    page,
    pageSize,
  });

  if (keyword) {
    params.append("keyword", keyword);
  }

  return fetch(`${BASE_URL}/articles?${params.toString()}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`게시글 목록 조회 실패: ${res.status}`);
      }
      return response.json();
    })
    .catch((error) => {
      console.error(error.message);
    });
};

export const getArticle = (id) => {
  return fetch(`${BASE_URL}/articles/${id}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`게시글 상세 조회 실패: ${response.status}`);
      }
      return response.json();
    })
    .catch((error) => {
      console.error(error.message);
    });
};

//POST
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
        throw new Error(`게시글 생성 실패: ${response.status}`);
      }
      return response.json();
    })
    .catch((error) => {
      console.error(error.message);
    });
};

//PATCH
export const patchArticle = (id, data) => {
  return fetch(`${BASE_URL}/articles/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`게시글 수정 실패: ${response.status}`);
      }
      return response.json();
    })
    .catch((error) => {
      console.error(error.message);
    });
};

//DELETE
export const deleteArticle = (id) => {
  return fetch(`${BASE_URL}/articles/${id}`, {
    method: "DELETE",
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`게시글 삭제 실패: ${response.status}`);
      }
      return response.json();
    })
    .catch((error) => {
      console.error(error.message);
    });
};
