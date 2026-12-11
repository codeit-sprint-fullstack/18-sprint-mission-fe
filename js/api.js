// 공통 URL
export const BASE_URL = "https://panda-market-api-crud.vercel.app";
// API
export const api = {
  get: async (path, params = {}) => {
    const query = new URLSearchParams(params).toString();
    const url = query ? `${path}?${query}` : `${path}`;
    return request(url);
  },
  post: async (path, data) =>
    request(path, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }),

  patch: async (path, data) =>
    request(path, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }),

  delete: async (path) => request(path, { method: "DELETE" }),
};

// 공통 try-catch
export const request = async (path, options) => {
  try {
    const res = await fetch(`${BASE_URL}${path}`, options);
    if (!res.ok) throw new Error(`Http 에러 발생!: 상태코드 ${res.status}`);
    return res.status === 204 ? null : await res.json();
  } catch (error) {
    console.error(error.message);
    throw error;
  }
};
