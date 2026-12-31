import "./ProductItem.css";
import logo from "@/assets/logo.png";

function ProductItem({ name, price }) {
  return (
    <li className="item">
      <img className="item-img" src={logo} alt="상품이미지" />
      <div className="item-info">
        <p className="item-name">{name}</p>
        <p className="item-price">{price.toLocaleString("ko-KR")}원</p>
      </div>
    </li>
  );
}

export default ProductItem;
