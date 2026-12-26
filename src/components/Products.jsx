import { useEffect, useState } from "react";
import { useMediaQuery } from "react-responsive";
import ProductCard from "./ProductCard";
import Pagination from "./Pagination";
import SortDropdown from "./SortDropdown";
import search from "../assets/search.svg";
import "../styles/Products.css";

const PRODUCTS_URL = "https://panda-market-api.vercel.app/products";

function Products() {
  const [products, setProducts] = useState([]);
  const [bests, setBests] = useState([]);
  const [postPd, setPostPd] = useState(false);
  const [input, setIput] = useState("");
  const [keyword, setKeyword] = useState("");
  const [order, setOrder] = useState("recent");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);

  /* 정렬 */
  function handleSort(value) {
    setOrder(value);
    setCurrentPage(1);
  }

  /* 반응형 */
  const isTablet = useMediaQuery({
    minWidth: 744,
    maxWidth: 1023,
  });
  console.log("isTablet::", isTablet);
  const isMobile = useMediaQuery({ maxWidth: 743 });
  console.log("isMobile::", isMobile);
  const bestSize = isMobile ? 1 : isTablet ? 2 : 4;
  const allSize = isMobile ? 4 : isTablet ? 6 : 10;
  const [prevSize, setPrevSize] = useState(allSize);
  if (prevSize !== allSize) {
    setPrevSize(allSize);
    setCurrentPage(1);
  }

  /* bests 베스트상품 */
  useEffect(() => {
    let ignore = false;
    async function fetchBests() {
      try {
        const query = new URLSearchParams({
          page: 1,
          pageSize: bestSize,
          orderBy: "favorite",
        });
        const res = await fetch(`${PRODUCTS_URL}?${query}`);
        if (!res.ok) throw new Error(`에러 발생! 원인:${res.status}`);
        const data = await res.json();
        console.log(data.list);
        if (!ignore) setBests(data.list);
      } catch (err) {
        console.error(err.message);
      }
    }
    fetchBests();
    return () => {
      ignore = true;
    };
  }, [bestSize]);

  /* products 판매중상품 + dropdown + pagination */
  useEffect(() => {
    let ignore = false;
    async function fetchProducts() {
      try {
        const query = new URLSearchParams({
          page: currentPage,
          pageSize: allSize,
          orderBy: order,
          keyword,
        });
        const res = await fetch(`${PRODUCTS_URL}?${query}`);
        if (!res.ok) throw new Error(`에러 발생! 원인:${res.status}`);
        const data = await res.json();
        console.log(data.list);
        if (!ignore) {
          setProducts(data.list);
          setTotalPage(Math.ceil(data.totalCount / allSize)); // pagination
        }
      } catch (err) {
        console.error(err.message);
      }
    }
    fetchProducts();
    return () => {
      ignore = true;
    };
  }, [currentPage, order, keyword, allSize]);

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
          {bests.map((product) => (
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
              onChange={(e) => setIput(e.target.value)}
            />
          </div>
          {/* 상품 등록 */}
          <button
            type="button"
            className="pd-post"
            onClick={() => setPostPd(true)}
          >
            상품 등록하기
          </button>
          {/* drop down */}
          <SortDropdown order={order} onOrderChange={handleSort} />
        </div>

        <div className="products" id="all">
          {products.map((product) => (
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
