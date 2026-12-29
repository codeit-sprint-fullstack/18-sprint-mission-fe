import styles from './Pagination.module.css';
import arrowLeftIcon from '../assets/icons/ic-arrow-left.svg';
import arrowLeftInactiveIcon from '../assets/icons/ic-arrow-left-inactive.svg';
import arrowRightIcon from '../assets/icons/ic-arrow-right.svg';
import arrowRightInactiveIcon from '../assets/icons/ic-arrow-right-inactive.svg';

export default function Pagination({
  currentPage,
  totalCount,
  pageSize,
  onPageChange,
  pageGroupSize = 5,
}) {
  const totalPage = Math.ceil(totalCount / pageSize);
  const isFirstPage = currentPage <= 1;
  const isLastPage = currentPage >= totalPage;

  const startPage =
    Math.floor((currentPage - 1) / pageGroupSize) * pageGroupSize + 1;
  const endPage = Math.min(startPage + pageGroupSize - 1, totalPage);

  const pageNumbers = [];
  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }

  if (totalPage === 0) return null;

  return (
    <nav className={styles.pagination} aria-label="페이지네이션">
      <button
        type="button"
        className={styles.button}
        disabled={isFirstPage}
        onClick={() => onPageChange(currentPage - 1)}
        aria-label="이전 페이지"
      >
        <img
          src={isFirstPage ? arrowLeftInactiveIcon : arrowLeftIcon}
          alt=""
          aria-hidden="true"
          className={styles.icon}
        />
      </button>
      {pageNumbers.map((page) => (
        <button
          key={page}
          type="button"
          className={`${styles.button} ${page === currentPage ? styles.active : ''}`}
          onClick={() => onPageChange(page)}
          aria-current={page === currentPage ? 'page' : undefined}
        >
          {page}
        </button>
      ))}
      <button
        type="button"
        className={styles.button}
        disabled={isLastPage}
        onClick={() => onPageChange(currentPage + 1)}
        aria-label="다음 페이지"
      >
        <img
          src={isLastPage ? arrowRightInactiveIcon : arrowRightIcon}
          alt=""
          aria-hidden="true"
          className={styles.icon}
        />
      </button>
    </nav>
  );
}
