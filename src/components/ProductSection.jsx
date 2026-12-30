import ProductItem from "./ProductItem";

function ProductSection({ status, products, isBest }) {
  if (status === "loading") {
    return <p className="message">상품을 불러오는 중이에요.</p>;
  }
  if (status === "error") {
    return (
      <p className="message">
        상품을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.
      </p>
    );
  }
  if (products.length === 0) {
    return <p className="message">검색 결과가 없어요.</p>;
  }

  return (
    <ul className={isBest ? "items best" : "items"}>
      {products.map((item) => (
        <ProductItem key={item.id} {...item} />
      ))}
    </ul>
  );
}
export default ProductSection;
