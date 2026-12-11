import { BASE_URL } from "./services/ArticleService";
const request = async (path) => {
  try {
    const res = await fetch(`${BASE_URL}${path}`);
    if (!res.ok) throw new Error(`Http 에러 발생!: 상태코드 ${res.status}`);
    return await res.json();
  } catch (error) {
    console.error(error.message);
    throw error;
  }
};
