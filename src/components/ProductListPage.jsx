import { useEffect, useState } from 'react';
import { getProductList } from '../api/products';
import { useFetch } from '../hooks/useFetch';
import { useIsMobile, useIsTablet } from '../hooks/useMediaQuery';
import ProductList from './ProductList';
import Pagination from './Pagination';
import ProductHeader from './ProductHeader';
import styles from './ProductListPage.module.css';

export default function ProductListPage() {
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

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedKeyword(keyword);
      setPgNum(1);
    }, 500);

    return () => clearTimeout(timer);
  }, [keyword]);

  const { data: bestData } = useFetch(
    () =>
      getProductList({ page: 1, pageSize: bestPageSize, orderBy: 'favorite' }),
    [bestPageSize],
  );

  const { data: productsData } = useFetch(
    () =>
      getProductList({
        page: pgNum,
        pageSize,
        orderBy: order,
        keyword: debouncedKeyword,
      }),
    [pgNum, pageSize, order, debouncedKeyword],
  );

  const bestItems = bestData?.list ?? [];
  const items = productsData?.list ?? [];
  const totalCount = productsData?.totalCount ?? 0;

  const handleOrderChange = (newOrder) => {
    setOrder(newOrder);
    setPgNum(1);
  };

  return (
    <main className={styles.main}>
      <h1 className={styles.srOnly}>중고마켓</h1>
      <div className={styles.container}>
        <section className={styles.bestSection}>
          <h2>베스트 상품</h2>
          <ProductList items={bestItems} variant="best" />
        </section>
        <section className={styles.productSection}>
          <div className={styles.productContent}>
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
  );
}
