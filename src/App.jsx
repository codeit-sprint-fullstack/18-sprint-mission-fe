import { useEffect, useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProductSection from "./components/ProductSection";
import Pagination from "./components/Pagination";

import "./App.css";
import search from "./assets/ic_search.svg";

const BASE_URL = "https://panda-market-api.vercel.app/products";

const PAGE_ITEM = 10;

function App() {
  const [products, setProducts] = useState([]); // 상품데이터
  const [orderBy, setOrderBy] = useState("recent"); // 정렬
  const [page, setPage] = useState(1); // 현재 페이지
  const [lastPage, setLastPage] = useState(1); // 마지막 페이지
  const [keyword, setKeyword] = useState(""); // 검색어
  const [bestProducts, setBestProducts] = useState([]); // 베스트 상품
  const [status, setStatus] = useState("loading"); // 상태
  const [bestStatus, setBestStatus] = useState("loading");

  useEffect(() => {
    let url = `${BASE_URL}?page=${page}&pageSize=${PAGE_ITEM}&orderBy=${orderBy}`;
    if (keyword !== "") url = `${url}&keyword=${encodeURIComponent(keyword)}`;
    fetch(url) // URL로 fetch 요청
      .then((res) => {
        if (!res.ok) throw new Error(`상품요청실패 ${res.status}`);
        return res.json(); // 응답을 json으로 변환
      })
      .then(({ list, totalCount }) => {
        setProducts(list); // list 목록만 꺼내 저장하기
        setLastPage(Math.ceil(totalCount / PAGE_ITEM)); // 마지막 페이지 계산
        setStatus("success");
      })
      .catch((e) => {
        setStatus("error");
        console.error(e);
      });
  }, [orderBy, page, keyword, setStatus]);

  useEffect(() => {
    fetch(`${BASE_URL}?page=1&pageSize=4&orderBy=favorite`)
      .then((res) => {
        if (!res.ok) throw new Error(`베스트 상품요청실패 ${res.status}`);
        return res.json();
      })
      .then(({ list }) => {
        setBestProducts(list);
        setBestStatus("success");
      })
      .catch((e) => {
        console.error("베스트 상품조회 오류", e);
        setBestStatus("error");
      });
  }, []);

  const onSearch = (e) => {
    e.preventDefault(); // 새로고침 막기
    setKeyword(e.target.search.value);
    setPage(1); // 첫 페이지로 돌아가기
  };

  return (
    <>
      <Header />
      <main className="market">
        <section>
          <h2 className="section-title">베스트 상품</h2>
          <ProductSection status={bestStatus} products={bestProducts} isBest />
        </section>

        <section>
          <div className="toolbar">
            <h2 className="section-title">판매 중인 상품</h2>

            <form className="search" onSubmit={onSearch}>
              <img src={search} alt="검색아이콘" />
              <input
                name="search"
                placeholder="검색할 상품을 입력해주세요"
                aria-label="상품 검색"
              />
            </form>

            <a href="/registration" className="btn btn-register">
              상품 등록하기
            </a>

            <select
              className="sort"
              aria-label="정렬 기준"
              value={orderBy}
              onChange={(e) => {
                setOrderBy(e.target.value);
                setPage(1);
              }}
            >
              <option value="recent">최신순</option>
              <option value="favorite">좋아요순</option>
            </select>
          </div>

          <ProductSection status={status} products={products} />
          <Pagination page={page} setPage={setPage} lastPage={lastPage} />
        </section>
      </main>
      <Footer />
    </>
  );
}

export default App;
