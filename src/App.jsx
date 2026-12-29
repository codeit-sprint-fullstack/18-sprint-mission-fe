import { useEffect, useState } from "react";
import "./App.css";

const URL =
  "https://panda-market-api.vercel.app/products?page=1&pageSize=10&orderBy=recent";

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
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(URL) // URL로 fetch 요청
      .then((res) => res.json()) // 응답을 json으로 변환
      .then((data) => setProducts(data.list)); // list 목록만 꺼내 저장하기
  }, []);

  return (
    <ul className="items">
      {products.map((item) => {
        return <ProductItem key={item.id} {...item} />;
      })}
    </ul>
  );
}

export default App;
