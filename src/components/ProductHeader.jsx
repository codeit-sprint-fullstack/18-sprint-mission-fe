import Button from './Button';
import SearchInput from './SearchInput';
import SortDropdown from './SortDropdown';
import styles from './ProductHeader.module.css';

export default function ProductHeader({
  isMobile,
  keyword,
  onKeywordChange,
  order,
  onOrderChange,
}) {
  return (
    <div className={styles.sectionHeader}>
      {isMobile ? (
        <>
          <div className={styles.top}>
            <h2>판매 중인 상품</h2>
            <Button variant="primary">상품 등록하기</Button>
          </div>
          <div className={styles.toolbar}>
            <SearchInput
              value={keyword}
              onChange={onKeywordChange}
              placeholder="검색할 상품을 입력해주세요"
            />
            <SortDropdown
              value={order}
              onChange={onOrderChange}
              variant="icon"
            />
          </div>
        </>
      ) : (
        <>
          <h2>판매 중인 상품</h2>
          <div className={styles.toolbar}>
            <SearchInput
              value={keyword}
              onChange={onKeywordChange}
              placeholder="검색할 상품을 입력해주세요"
            />
            <Button variant="primary">상품 등록하기</Button>
            <SortDropdown value={order} onChange={onOrderChange} />
          </div>
        </>
      )}
    </div>
  );
}
