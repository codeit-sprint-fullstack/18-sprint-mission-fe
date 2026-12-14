const BASE_URL = "https://panda-market-api-crud.vercel.app";

export function getArticleList(page = 1, pageSize = 10, keyword = "") {
  const params = new URLSearchParams({
    page,
    pageSize,
    keyword,
  });

  return fetch(`${BASE_URL}/articles?${params}`, { method: "GET" })
    .then((response) => {
      if (!response.ok) {
        throw new error(`HTTP Error: ${response.status}`);
      }
      return response.json();
    })
    .catch((error) => console.error(error.message));
}

export function getArticle(id) {
  return fetch(`${BASE_URL}/${id}`, {
    method: "GET",
  })
    .then((response) => {
      if (!response.ok) {
        throw new error(`HTTP Error: ${response.status}`);
      }
      return response.json();
    })
    .catch((error) => {
      console.error(error.message);
    });
}
export function createArticle(title, content, image) {
  return fetch(`${BASE_URL}/articles`, {
    method: "POST",
    headers: {
      "content-Type": "application/json",
    },
    body: JSON.stringify({
      title,
      content,
      image,
    }),
  })
    .then((response) => {
      if (!response.ok) {
        throw new error(`HTTP error: ${response.status}`);
      }
      return response.json();
    })
    .catch((error) => {
      console.error(error.message);
    });
}

export function patchArticle(id, data) {
  return fetch(`${BASE_URL}/articles/${id}`, {
    method: "PATCH",
    headers: {
      "content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })
    .then((response) => {
      if (!response.ok) {
        throw new error(`HTTP error: ${response.status}`);
      }
      return response.json();
    })
    .catch((error) => {
      console.error(error.message);
    });
}

export function deleteArticle(id) {
  return fetch(`${BASE_URL}/articles/${id}`, {
    method: "DELETE",
  })
    .then((response) => {
      if (!response.ok) {
        throw new error(`HTTP error: ${response.status}`);
      }
      console.log("게시글 삭제 완료");
    })
    .catch((error) => {
      console.error(error.message);
    });
}
