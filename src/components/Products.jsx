import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import Pagination from "./Pagination";
import SortDropdown from "./SortDropdown";
import useProduct from "./useProduct";
import useBreakpoint from "./useBreakpoint";
import search from "../assets/search.svg";
import "../styles/Products.css";

function Products() {
  /* 반응형 */
  const { isMobile, isTablet } = useBreakpoint();
  const bestSize = isMobile ? 1 : isTablet ? 2 : 4;
  const allSize = isMobile ? 4 : isTablet ? 6 : 10;
  /* state */
  const [input, setInput] = useState("");
  const [keyword, setKeyword] = useState("");
  const [order, setOrder] = useState("recent");
  const [currentPage, setCurrentPage] = useState(1);
  const [prevSize, setPrevSize] = useState(allSize);

  /* 페이지 크기가 바뀌면 1쪽으로 이동 */
  if (prevSize !== allSize) {
    setPrevSize(allSize);
    setCurrentPage(1);
  }

  /* 정렬 바뀌면 처음부터 */
  function handleSort(value) {
    setOrder(value);
    setCurrentPage(1);
  }

  /* 베스트상품 */
  const best = useProduct({ page: 1, pageSize: bestSize, orderBy: "favorite" });

  /* 판매중상품 + dropdown + pagination */
  const all = useProduct({
    page: currentPage,
    pageSize: allSize,
    orderBy: order,
    keyword,
  });

  /* 전체 페이지 수 */
  const totalPage = Math.ceil(all.totalCount / allSize);

  /* Search 실시간 검색 */
  useEffect(() => {
    const timer = setTimeout(() => {
      setKeyword(input.trim());
      setCurrentPage(1);
    }, 500);
    return () => clearTimeout(timer);
  }, [input]);

  return (
    <div className="container">
      <div className="products-wrapper">
        <h3>베스트 상품</h3>
        <div className="products" id="best">
          {best.list.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
      <div className="products-wrapper">
        <div className="toolbar">
          <h3 className="title">판매 중인 상품</h3>
          {/* 검색창 */}
          <div className="search">
            <img src={search} alt="검색" />
            <input
              type="text"
              value={input}
              placeholder="검색할 상품을 입력해주세요"
              onChange={(e) => setInput(e.target.value)}
            />
          </div>
          {/* 상품 등록 */}
          <button type="button" className="pd-post">
            상품 등록하기
          </button>
          {/* drop down */}
          <SortDropdown order={order} onOrderChange={handleSort} />
        </div>

        <div className="products" id="all">
          {all.list.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        {/* pagination */}
        <Pagination
          currentPage={currentPage}
          totalPage={totalPage}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
}
export default Products;
