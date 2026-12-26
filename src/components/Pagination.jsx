import ArrowIcons from "./ArrowIcon";
function Pagination({ currentPage, totalPage, onPageChange }) {
  return (
    <div className="pagination">
      <div className="page-inner">
        <button disabled={currentPage === 1} onClick={() => onPageChange(1)}>
          <ArrowIcons className="arrow" id="left" />
        </button>

        {Array.from({ length: Math.min(totalPage, 5) }, (_, i) => i + 1).map(
          (num) => (
            <button
              key={num}
              className={`page-num ${num === currentPage ? "active" : ""}`}
              onClick={() => onPageChange(num)}
            >
              {num}
            </button>
          ),
        )}

        <button
          disabled={currentPage === totalPage}
          onClick={() => onPageChange(totalPage)}
        >
          <ArrowIcons className="arrow" />
        </button>
      </div>
    </div>
  );
}

export default Pagination;
