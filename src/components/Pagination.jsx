import ArrowIcons from "./ArrowIcon";
import "../styles/Products.css";
export default function Pagination() {
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  return (
    <div className="pagination">
      <div className="page-inner">
        <button disabled={currentPage === 1} onClick={() => setCurrentPage(1)}>
          <ArrowIcons className="arrow" id="left" />
        </button>

        {Array.from({ length: Math.min(totalPage, 5) }, (_, i) => i + 1).map(
          (num) => (
            <button
              key={num}
              className={`page-num ${num === currentPage ? "active" : ""}`}
              onClick={() => setCurrentPage(num)}
            >
              {num}
            </button>
          ),
        )}

        <button
          disabled={currentPage === totalPage}
          onClick={() => setCurrentPage(totalPage)}
        >
          <ArrowIcons className="arrow" />
        </button>
      </div>
    </div>
  );
}
