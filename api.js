const BASE_URL = 'https://panda-market-api-crud.vercel.app';

const getErrorMessage = (status) => {
  const messages = {
    400: '잘못된 요청입니다',
    401: '로그인이 필요합니다',
    403: '접근 권한이 없습니다',
    404: '요청한 데이터를 찾을 수 없습니다',
    500: '서버에 문제가 발생했습니다',
  };
  return messages[status] || `알 수 없는 에러: ${status}`;
};

const request = async (endpoint, options = {}) => {
  const config = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  };

  const response = await fetch(`${BASE_URL}${endpoint}`, config);

  if (!response.ok) {
    throw new Error(getErrorMessage(response.status));
  }

  if (response.status === 204) return null;

  return response.json();
};

export const api = {
  get: (endpoint) => request(endpoint),
  post: (endpoint, data) =>
    request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  patch: (endpoint, data) =>
    request(endpoint, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
  delete: (endpoint) =>
    request(endpoint, {
      method: 'DELETE',
    }),
};
