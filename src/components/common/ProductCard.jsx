import "../../styles/ProductCard.css";

function ProductCard({ product }) {
  const onErrorImage = (e) => {
    if (e.target.dataset.fallback) return;
    e.target.dataset.fallback = true;
    e.target.src = "/images/img_default.png";
  };
  return (
    <li className="product-card">
      <img
        className="product-image"
        src={product.images[0] || "/images/img_default.png"}
        alt="상품 이미지"
        onError={onErrorImage}
      />
      <div className="product-content">
        <p className="name">{product.name}</p>
        <p className="price">{product.price.toLocaleString()}원</p>
        <div className="product-likes">
          <img
            className="likes-icon"
            src="/images/icons/ic_heart.svg"
            alt="좋아요"
          />
          <p className="likes-count">{product.favoriteCount}</p>
        </div>
      </div>
    </li>
  );
}

export default ProductCard;
