import { useState } from "react";
import { Link } from "react-router";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductSection from "@/components/ProductSection";
import Pagination from "@/components/Pagination";

import useProducts from "@/hooks/useProducts";
import useDevice from "@/hooks/useDevice";

import "./App.css";
import search from "@/assets/ic_search.svg";

const PAGE_SIZE = { pc: 10, tablet: 6, mobile: 4 }; // 전체 상품 개수

function App() {
  const [page, setPage] = useState(1); // 현재 페이지
  const [keyword, setKeyword] = useState(""); // 검색어

  const device = useDevice(); // 디바이스종류
  const [prevDevice, setPrevDevice] = useState(device); // 바로 전의 화면 크기
  if (prevDevice !== device) {
    const firstIndex = (page - 1) * PAGE_SIZE[prevDevice]; // 보던 첫 상품 앞에 있는 상품 수
    setPrevDevice(device); // 지금 크기를 「전」으로 기억해 두기
    setPage(Math.floor(firstIndex / PAGE_SIZE[device]) + 1); // 그 상품이 있는 새 페이지
  }

  // 상품데이터
  const { products, lastPage, status } = useProducts({
    page,
    pageSize: PAGE_SIZE[device],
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
