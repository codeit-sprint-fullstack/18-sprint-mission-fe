import "../styles/Pagination.css";

const PAGE_GROUP_SIZE = 5;

function Pagination({ page, totalPages, onChangePage }) {
  const startPage =
    Math.floor((page - 1) / PAGE_GROUP_SIZE) * PAGE_GROUP_SIZE + 1;
  const endPage = Math.min(startPage + PAGE_GROUP_SIZE - 1, totalPages);
  const pageNumbers = Array.from(
    { length: endPage - startPage + 1 },
    (_, i) => startPage + i,
  );

  return (
    <div className="pagination-container">
      <button
        className={`page-btn ${page <= 1 ? "hidden" : ""}`}
        onClick={() => onChangePage(page - 1)}
      >
        <img
          className="arrow-img"
          src="/images/icons/arrow_left.svg"
          alt="arrow_left"
        />
      </button>
      {pageNumbers.map((pageNum) => (
        <button
          key={`page-${pageNum}`}
          className={`page-btn ${pageNum === page ? "selected" : ""}`}
          onClick={() => onChangePage(pageNum)}
        >
          {pageNum}
        </button>
      ))}
      <button
        className={`page-btn ${page >= totalPages ? "hidden" : ""}`}
        onClick={() => onChangePage(page + 1)}
      >
        <img
          className="arrow-img"
          src="/images/icons/arrow_right.svg"
          alt="arrow_right"
        />
      </button>
    </div>
  );
}

export default Pagination;
