/* -----------------------------
 * 리팩터링 코드 (강사 추가 과제용)
 * 스프린트 미션 완료 후 서비스에서 이 api를 import 해서 사용
 * ----------------------------- */

const BASE_URL = "https://panda-market-api-crud.vercel.app";

async function request(path, options = {}) {
  const config = {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  };

  const response = await fetch(`${BASE_URL}${path}`, config);

  if (!response.ok) {
    throw new Error(`HTTP 에러! 상태: ${response.status}`);
  }

  if (response.status === 204) return null;
  return response.json();
}

export const api = {
  get: (path) => request(path),
  post: (path, data) =>
    request(path, { method: "POST", body: JSON.stringify(data) }),
  patch: (path, data) =>
    request(path, { method: "PATCH", body: JSON.stringify(data) }),
  delete: (path) => request(path, { method: "DELETE" }),
};
