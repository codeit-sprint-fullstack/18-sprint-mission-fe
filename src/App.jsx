import { useState } from "react";
import { Link } from "react-router";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductSection from "@/components/ProductSection";
import Pagination from "@/components/Pagination";

import useProducts from "@/hooks/useProducts";
import usePage from "@/hooks/usePage";

import "./App.css";
import search from "@/assets/ic_search.svg";

function App() {
  const [keyword, setKeyword] = useState(""); // 검색어
  const { page, setPage, pageSize } = usePage();

  // 상품데이터
  const { products, lastPage, status } = useProducts({
    page,
    pageSize,
    keyword,
  });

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
          <div className="toolbar">
            <h2 className="section-title">판매 중인 상품</h2>

            <form className="search" onSubmit={onSearch}>
              <img src={search} alt="" />

              <input
                name="search"
                placeholder="검색할 상품을 입력해주세요"
                aria-label="상품 검색"
              />
            </form>

            <Link to="/registration" className="btn btn-register">
              상품 등록하기
            </Link>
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
