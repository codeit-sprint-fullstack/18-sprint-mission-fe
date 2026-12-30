import { useEffect, useState } from "react";
import Button from "../components/common/Button";
import ProductCard from "../components/common/ProductCard";
import Dropdown from "../components/common/Dropdown";
import SearchInput from "../components/common/SearchInput";

import "../styles/ProductsPage.css";
import { useDevice } from "../contexts/DeviceProvider";
import Pagination from "../components/Pagination";
import { useProducts } from "../hooks/useProducts";

const PAGE_SIZE = {
  DESKTOP: { bestPageSize: 4, sellingPageSize: 10 },
  TABLET: { bestPageSize: 2, sellingPageSize: 6 },
  MOBILE: { bestPageSize: 1, sellingPageSize: 4 },
};

function ProductsPage() {
  // 기기 정보 가져오기
  const { device } = useDevice();

  // 검색 쿼리 관련
  const [page, setPage] = useState(1);
  const [orderBy, setOrderBy] = useState("recent");
  const [searchInput, setSearchInput] = useState("");
  const [keyword, setKeyword] = useState("");

  // 기기 별 페이지사이즈
  const { bestPageSize, sellingPageSize } = PAGE_SIZE[device];

  // 화면 사이즈 (기기 정보) 변경 전 페이지 사이즈
  const [prePageSize, setPrePageSize] = useState(sellingPageSize);

  // 화면 사이즈 변경(기기 화면 변경)시 page 값을 1로 변경
  if (sellingPageSize !== prePageSize) {
    setPrePageSize(sellingPageSize);
    setPage(1);
  }

  // 베스트 상품 가져오기
  const {
    data: bestData,
    loading: bestProductsLoading,
    error: bestProductsError,
  } = useProducts({ pageSize: bestPageSize, orderBy: "favorite" });

  // 판매 중인 상품 가져오기
  const {
    data: sellingData,
    loading: productsLoading,
    error: productsError,
  } = useProducts({ page, pageSize: sellingPageSize, orderBy, keyword });

  // 입력이 멈췄을 때 검색어 확정
  useEffect(() => {
    const timerId = setTimeout(() => {
      const confirmedKeyword = searchInput.trim();
      if (confirmedKeyword === keyword) return;

      setKeyword(confirmedKeyword);
      setPage(1);
    }, 200);

    return () => clearTimeout(timerId);
  }, [searchInput, keyword]);

  // 검색어 입력 핸들러
  const handleSearch = (e) => {
    setSearchInput(e.target.value);
  };

  // 정렬 방식 입력 핸들러
  const handleOrderBy = (value) => {
    setOrderBy(value);
    setPage(1);
  };

  const bestProducts = bestData?.list ?? [];
  const products = sellingData?.list ?? [];

  const totalPages = Math.ceil(
    (sellingData?.totalCount ?? 0) / sellingPageSize,
  );

  return (
    <div className="container">
      <section className="best-products">
        <h2 className="title">베스트 상품</h2>
        {bestProductsError ? (
          <p className="products-message">상품을 불러오지 못했습니다..</p>
        ) : bestProducts.length > 0 ? (
          <ul className="best-products-list">
            {bestProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ul>
        ) : (
          <p className="products-message">
            {bestProductsLoading ? "로딩 중..." : "검색 결과가 없습니다."}
          </p>
        )}
      </section>
      <section className="selling-products">
        <div className="selling-products-header">
          <h2 className="title">판매 중인 상품</h2>
          <div className="search-inputs">
            <SearchInput keyword={searchInput} onChange={handleSearch} />
            <Button>상품 등록하기</Button>
            <Dropdown orderBy={orderBy} onClickOrderBy={handleOrderBy} />
          </div>
        </div>
        {productsError ? (
          <p className="products-message">상품을 불러오지 못했습니다..</p>
        ) : products.length > 0 ? (
          <ul className="products-list">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ul>
        ) : (
          <p className="products-message">
            {productsLoading ? "로딩 중..." : "검색 결과가 없습니다."}
          </p>
        )}
        <Pagination
          page={page}
          totalPages={totalPages}
          onChangePage={setPage}
        />
      </section>
    </div>
  );
}

export default ProductsPage;
