import { useEffect, useState } from "react";

export const BASE_URL = "https://eunjeong-sprint-be.onrender.com/products";

function useProducts({ page, pageSize, keyword = "" }) {
  const [products, setProducts] = useState([]);
  const [lastPage, setLastPage] = useState(1);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let ignore = false;
    const offset = (page - 1) * pageSize; // 앞에서 건너뛸 상품 수
    let url = `${BASE_URL}?offset=${offset}&limit=${pageSize}`;
    if (keyword !== "") url = `${url}&keyword=${encodeURIComponent(keyword)}`;
    fetch(url) // URL로 fetch 요청
      .then((res) => {
        if (!res.ok) throw new Error(`상품요청실패 ${res.status}`);
        return res.json(); // 응답을 json으로 변환
      })
      .then(({ list, totalCount }) => {
        if (ignore) return; // 응답을 받아도 무시한다
        setProducts(list); // list 목록만 꺼내 저장하기
        setLastPage(Math.ceil(totalCount / pageSize)); // 마지막 페이지 계산
        setStatus("success");
      })
      .catch((e) => {
        if (ignore) return; // 에러처리를 무시한다
        setStatus("error");
        console.error(e);
      });
    return () => {
      // 새로운 useEffect가 실행되기 직전에 React 자체에서 자동으로 실행시킨다.
      // 새로운 요청이 시작되면 이전의 요청은 무시된다.
      ignore = true;
    };
  }, [page, keyword, pageSize]);

  return { products, lastPage, status }; // 상품데이터, 마지막페이지, 상태
}

export default useProducts;
