// Article API 관련 함수
// .then() 메서드를 이용하여 비동기 처리 /.catch() 를 이용하여 오류 처리
const BASE_URL = "https://panda-market-api-crud.vercel.app";
// GET -  getArticleList(): page, pageSize, keyword 쿼리 파라미터 이용
function getArticleList({ page = 1, pageSize = 10, keyword = "" } = {}) {
  const query = new URLSearchParams({ page, pageSize, keyword });
  return fetch(`${BASE_URL}/articles?${query}`)
    .then((res) => {
      if (!res.ok) throw new Error(`Http 에러 발생!: 상태코드 ${res.status}`);
      return res.json();
    })

    .catch((error) => {
      console.error(error.message);
    });
}

function getArticle() {
  return fetch(`${BASE_URL}/articles`)
    .then((res) => {
      if (!res.ok) throw new Error(`Http 에러 발생!: 상태코드 ${res.status}`);
      return res.json();
    })
    .catch((error) => {
      console.error(error.message);
    });
}

// POST - request body에 title, content, image 를 포함
function createArticle() {
  return fetch(`${BASE_URL}/articles`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title, content, image }),
  })
    .then((res) => {
      if (!res.ok) throw new Error(`Http 에러 발생!: 상태코드 ${res.status}`);
      return res.json();
    })
    .catch((error) => {
      console.error(error.message);
    });
}

// PATCH
function patchArticle() {
  return fetch(`${BASE_URL}/articles`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(),
  })
    .then((res) => {
      if (!res.ok) throw new Error(`Http 에러 발생!: 상태코드 ${res.status}`);
      return res.json();
    })
    .catch((error) => {
      console.error(error.message);
    });
}

// DELETE
function deleteArticle() {
  return fetch(`${BASE_URL}/articles`, {
    method: "DELETE",
  })
    .then((res) => {
      if (!res.ok) throw new Error(`Http 에러 발생!: 상태코드 ${res.status}`);
    })
    .catch((error) => {
      console.error(error.message);
    });
}
