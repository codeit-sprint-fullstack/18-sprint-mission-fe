import "./Pagination.css";
import prevIcon from "../assets/btn_prev.svg";
import nextIcon from "../assets/btn_next.svg";

function Pagination({ page, setPage, lastPage }) {
  const startPage = Math.floor((page - 1) / 5) * 5 + 1; // 첫 번째 숫자
  const pageNumbers = [0, 1, 2, 3, 4]
    .map((i) => startPage + i)
    .filter((number) => number <= lastPage);

  return (
    <nav className="pagination" aria-label="페이지 이동">
      <button
        className="page-arrow"
        aria-label="이전 페이지"
        onClick={() => setPage((prev) => prev - 1)}
        disabled={page <= 1}
      >
        <img src={prevIcon} alt="" />
      </button>
      {pageNumbers.map((number) => (
        <button
          key={number}
          className={page === number ? "page-btn active" : "page-btn"}
          onClick={() => setPage(number)}
          disabled={page === number}
        >
          {number}
        </button>
      ))}
      <button
        className="page-arrow"
        aria-label="다음 페이지"
        onClick={() => setPage((prev) => prev + 1)}
        disabled={page >= lastPage}
      >
        <img src={nextIcon} alt="" />
      </button>
    </nav>
  );
}

export default Pagination;
