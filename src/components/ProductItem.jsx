import { useState } from "react";
import heart from "../assets/ic_heart.svg";
import "./ProductItem.css";

function ProductItem({ name, images, favoriteCount, price }) {
  const [isBroken, setIsBroken] = useState(false); // 처음에는 실패하지 않은 상태

  const imgError =
    isBroken ||
    !images[0] ||
    images[0].includes("test") ||
    images[0].includes("example");

  return (
    <li className="item">
      {imgError ? (
        <div className="item-img" />
      ) : (
        <img
          className="item-img"
          src={images[0]}
          alt={name}
          onError={() => setIsBroken(true)}
        />
      )}

      <div className="item-info">
        <p className="item-name">{name}</p>
        <p className="item-price">{price.toLocaleString("ko-KR")}원</p>
        <div className="item-favorite">
          <img src={heart} alt="좋아요" />
          <p>{favoriteCount.toLocaleString("ko-KR")}</p>
        </div>
      </div>
    </li>
  );
}

export default ProductItem;
