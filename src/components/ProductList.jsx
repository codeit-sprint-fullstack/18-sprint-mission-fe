import ProductListItem from './ProductListItem';
import styles from './ProductList.module.css';

export default function ProductList({ items, variant = 'default' }) {
  const classNames = `${styles.productList} ${styles[variant] || ''}`.trim();

  return (
    <ul className={classNames}>
      {items.map((item) => (
        <ProductListItem key={item.id} item={item} />
      ))}
    </ul>
  );
}
