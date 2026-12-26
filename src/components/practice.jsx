import { useEffect, useState } from "react";

const PRODUCTS_URL = "https://panda-market-api.vercel.app/products";
const SORT_OPTIONS = [
  { value: "recent", label: "최신순" },
  { value: "favorite", label: "좋아요순" },
];

function ProductCard({ name, price, favoriteCount, images }) {
  return (
    <div>
      <img src={images} />
      <div>
        <div className="name">{name}</div>
        <div className="price">{price}</div>
        <div className="like">{favoriteCount}</div>
      </div>
    </div>
  );
}
function Pagination({ page, setPage, totalPage }) {
  return (
    <div>
      <button onClick={() => setPage(1)} disabled={page === 1}>
        {"<<"}
      </button>
      {Array.from({ length: Math.min(totalPage, 5) }, (_, i) => i + 1).map(
        (num) => (
          <button key={num} onClick={() => setPage(num)}>
            {num}
            {num === page && "✔"}
          </button>
        ),
      )}
      <button onClick={() => setPage(totalPage)} disabled={page === totalPage}>
        {">>"}
      </button>
    </div>
  );
}

function Toolbar({ handleSave, input, setInput, handleReset, order }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <form onSubmit={handleSave}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button>검색</button>
      </form>
      <div className="drop">
        <button onClick={() => setIsOpen(!isOpen)}>
          {order === "recent" ? "최신순" : "좋아요순"}
        </button>
        {isOpen && (
          <ul>
            {SORT_OPTIONS.map((option) => (
              <li
                key={option.value}
                onClick={() => {
                  handleReset(option.value);
                  setIsOpen(false);
                }}
              >
                {option.label}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
export default function Practice() {
  const [bestProduct, setBestProduct] = useState([]);
  const [product, setProduct] = useState([]);
  const [err, setError] = useState("");
  const [order, setOrder] = useState("recent");
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const [input, setInput] = useState("");
  const [keyword, setKeyword] = useState("");

  function handleReset(sortOrder) {
    setOrder(sortOrder);
    setPage(1);
  }
  function handleSave(e) {
    e.preventDefault();
    setKeyword(input.trim());
    setPage(1);
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setKeyword(input.trim());
      setPage(1);
    }, 500);
    return () => clearTimeout(timer);
  }, [input]);

  /* 베스트상품목록 */
  useEffect(() => {
    async function server() {
      try {
        const qurey = new URLSearchParams({
          page: 1,
          pageSize: 4,
          orderBy: "favorite",
        });
        const res = await fetch(`${PRODUCTS_URL}?${qurey}`);
        if (!res.ok) throw new Error(`에러발생 원인:${res.status}`);
        const data = await res.json();
        console.log(data);
        console.log(data.list);
        setBestProduct(data.list);
      } catch (err) {
        console.error(err.message);
        setError(err.message);
      }
    }
    server();
  }, []);

  /* 상품목록 */
  useEffect(() => {
    async function server() {
      try {
        const qurey = new URLSearchParams({
          page: page,
          pageSize: 10,
          orderBy: order,
          keyword: keyword,
        });
        const res = await fetch(`${PRODUCTS_URL}?${qurey}`);
        if (!res.ok) throw new Error(`에러발생 원인:${res.status}`);
        const data = await res.json();
        console.log(data);
        console.log(data.list);
        setProduct(data.list);
        const pageCount = Math.ceil(data.totalCount / 10);
        setTotalPage(pageCount);
      } catch (err) {
        console.error(err.message);
        setError(err.message);
      }
    }
    server();
  }, [order, page, keyword]);
  console.log(order);
  return (
    <>
      <h3>베스트 상품</h3>
      {bestProduct.map((dum) => (
        <ProductCard
          key={dum.id}
          name={dum.name}
          price={dum.price.toLocaleString("ko-KR") + "원"}
          favoriteCount={dum.favoriteCount}
          images={dum.images[0]}
        />
      ))}
      <h3>판매중인 상품</h3>
      <Toolbar
        handleSave={handleSave}
        input={input}
        setInput={setInput}
        handleReset={handleReset}
        order={order}
      />

      {product.map((dum) => (
        <ProductCard
          key={dum.id}
          name={dum.name}
          price={dum.price.toLocaleString("ko-KR") + "원"}
          favoriteCount={dum.favoriteCount}
          images={dum.images[0]}
        />
      ))}

      <Pagination page={page} setPage={setPage} totalPage={totalPage} />
    </>
  );
}
