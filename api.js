const BASE_URL = "https://panda-market-api-crud.vercel.app";

const request = async (path, options = {}) => {
  const config = {
    ...options,
    headers: {
      "Content-Type": "application/json",
    },
    ...options.headers,
  };
  const response = await fetch(`${BASE_URL}${path}`, config);

  if (!response.ok) {
    throw new Error(`HTTP ERROR! Stataus Code: ${response.status}`);
  }

  const data = await response.json();

  return data;
};

const api = {
  get: (path) => request(path),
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

export default api;
