import likeIcon from "../assets/likeIcon.svg";
function ProductCard({ product }) {
  return (
    <div className="product-wrap">
      <div className="imgBox">
        <img src={product.images?.[0]} alt="상품 이미지" />
      </div>
      <div className="textBox">
        <span className="product-name">{product.name}</span>
        <span className="product-price">
          {product.price.toLocaleString()}원
        </span>
        <div className="like-wrap">
          <div className="like-icon">
            <img src={likeIcon} alt="좋아요" />
          </div>
          <div className="like-count">{product.favoriteCount}</div>
        </div>
      </div>
    </div>
  );
}
export default ProductCard;
