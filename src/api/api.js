const BASE_URL = "https://panda-market-api.vercel.app";

async function request(path, options = {}) {
  const config = {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  };

  const res = await fetch(`${BASE_URL}${path}`, config);

  if (!res.ok) {
    throw new Error(`HTTP ERROR code: ${res.status}`);
  }

  return res.json();
}

export const api = {
  get: (path, options) => request(path, options),
  post: (path, data) =>
    request(path, {
      method: "POST",
      body: JSON.stringify(data),
    }),
  patch: (path, data) =>
    request(path, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
  delete: (path) =>
    request(path, {
      method: "DELETE",
    }),
};
