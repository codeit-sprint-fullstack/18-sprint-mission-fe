import { useEffect, useState } from "react";

const BASE_URL = "https://panda-market-api.vercel.app/products";

function useProducts({ page, pageSize, orderBy, keyword = "" }) {
  const [products, setProducts] = useState([]);
  const [lastPage, setLastPage] = useState(1);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let url = `${BASE_URL}?page=${page}&pageSize=${pageSize}&orderBy=${orderBy}`;
    if (keyword !== "") url = `${url}&keyword=${encodeURIComponent(keyword)}`;
    fetch(url) // URL로 fetch 요청
      .then((res) => {
        if (!res.ok) throw new Error(`상품요청실패 ${res.status}`);
        return res.json(); // 응답을 json으로 변환
      })
      .then(({ list, totalCount }) => {
        setProducts(list); // list 목록만 꺼내 저장하기
        setLastPage(Math.ceil(totalCount / pageSize)); // 마지막 페이지 계산
        setStatus("success");
      })
      .catch((e) => {
        setStatus("error");
        console.error(e);
      });
  }, [orderBy, page, keyword, pageSize]);

  return { products, lastPage, status }; // 상품데이터, 마지막페이지, 상태
}

export default useProducts;
