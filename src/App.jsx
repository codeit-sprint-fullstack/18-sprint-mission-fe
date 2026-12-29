import { useEffect, useState } from "react";
import "./App.css";

const BASE_URL = "https://panda-market-api.vercel.app/products";

function ProductItem({ name, images, favoriteCount, price }) {
  const imgError =
    !images[0] || images[0].includes("test") || images[0].includes("example");
  return (
    <li className="item">
      {imgError ? (
        <div className="item-img" />
      ) : (
        <img className="item-img" src={images[0]} alt={name} />
      )}

      <span>{name}</span>
      <span>{price.toLocaleString("ko-KR")}원</span>
      <div>
        <div>하트</div>
        <span>{favoriteCount.toLocaleString("ko-KR")}</span>
      </div>
    </li>
  );
}

function App() {
  const [products, setProducts] = useState([]); // 상품데이터
  const [orderBy, setOrderBy] = useState("recent"); // 정렬

  useEffect(() => {
    fetch(`${BASE_URL}?page=1&pageSize=10&orderBy=${orderBy}`) // URL로 fetch 요청
      .then((res) => res.json()) // 응답을 json으로 변환
      .then(({ list }) => setProducts(list)); // list 목록만 꺼내 저장하기
  }, [orderBy]);

  return (
    <>
      <select value={orderBy} onChange={(e) => setOrderBy(e.target.value)}>
        <option value="recent">최신 순</option>
        <option value="favorite">좋아요 순</option>
      </select>

      <ul className="items">
        {products.map((item) => {
          return <ProductItem key={item.id} {...item} />;
        })}
      </ul>
    </>
  );
}

export default App;
