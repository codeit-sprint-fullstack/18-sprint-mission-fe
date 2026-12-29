import Header from './components/Header';
import Footer from './components/Footer';
import ProductList from './components/ProductList';
import Pagination from './components/Pagination';
import ProductHeader from './components/ProductHeader';
import { useEffect, useState } from 'react';
import { useIsMobile, useIsTablet } from './hooks/useMediaQuery';
import './App.css';

const BASE_URL = 'https://panda-market-api.vercel.app';
const PRODUCTS_ENDPOINT = '/products';

function App() {
  const [items, setItems] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [bestItems, setBestItems] = useState([]);
  const [pgNum, setPgNum] = useState(1);
  const [order, setOrder] = useState('recent');
  const [keyword, setKeyword] = useState('');
  const [debouncedKeyword, setDebouncedKeyword] = useState('');

  const isMobile = useIsMobile();
  const isTablet = useIsTablet();

  const bestPageSize = isMobile ? 1 : isTablet ? 2 : 4;
  const pageSize = isMobile ? 4 : isTablet ? 6 : 10;

  // 화면 크기 변경으로 pageSize가 바뀔 때 페이지를 1로 초기화
  const [prevPageSize, setPrevPageSize] = useState(pageSize);
  if (prevPageSize !== pageSize) {
    setPrevPageSize(pageSize);
    setPgNum(1);
  }

  const handleOrderChange = (newOrder) => {
    setOrder(newOrder);
    setPgNum(1);
  };

  useEffect(() => {
    async function fetchBestData() {
      try {
        const response = await fetch(
          `${BASE_URL}${PRODUCTS_ENDPOINT}?page=1&pageSize=${bestPageSize}&orderBy=favorite`,
        );
        if (!response.ok) throw new Error(`HTTP 에러 발생! ${response.status}`);
        const data = await response.json();
        setBestItems(data.list);
      } catch (err) {
        console.error(err);
      }
    }
    fetchBestData();
  }, [bestPageSize]);

  useEffect(() => {
    async function fetchData() {
      const params = new URLSearchParams({
        page: pgNum,
        pageSize,
        orderBy: order,
        keyword: debouncedKeyword,
      });

      try {
        const response = await fetch(
          `${BASE_URL}${PRODUCTS_ENDPOINT}?${params.toString()}`,
        );
        if (!response.ok) throw new Error(`HTTP 에러 발생! ${response.status}`);
        const { list, totalCount } = await response.json();
        setItems(list);
        setTotalCount(totalCount);
      } catch (error) {
        console.error(error.message);
      }
    }

    fetchData();
  }, [pgNum, order, debouncedKeyword, pageSize]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedKeyword(keyword);
      setPgNum(1);
    }, 500);

    return () => clearTimeout(timer);
  }, [keyword]);

  return (
    <>
      <Header />
      <main className="main">
        <h1 className="sr-only">중고마켓</h1>
        <div className="main-container">
          <section className="best-section">
            <h2>베스트 상품</h2>
            <ProductList items={bestItems} variant="best" />
          </section>
          <section className="product-section">
            <div className="product-content">
              <ProductHeader
                isMobile={isMobile}
                keyword={keyword}
                onKeywordChange={setKeyword}
                order={order}
                onOrderChange={handleOrderChange}
              />
              <ProductList items={items} />
            </div>
            <Pagination
              currentPage={pgNum}
              totalCount={totalCount}
              pageSize={pageSize}
              onPageChange={setPgNum}
            />
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;
