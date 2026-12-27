import defaultProductImg from '../assets/images/img-default-product.png';
import heartInactiveIcon from '../assets/icons/ic-heart-inactive.svg';
import styles from './ProductListItem.module.css';

export default function ProductListItem({ item }) {
  const { name, price, images, favoriteCount } = item;
  const imgUrl = images[0];

  // 이미지 URL은 있지만 로드에 실패(404/깨짐)할 경우 기본 이미지로 대체
  const handleImgError = (e) => {
    e.currentTarget.onerror = null; // 기본 이미지 로드 실패 시 무한 루프 방지
    e.currentTarget.src = defaultProductImg;
  };

  return (
    <li className={styles.productListItem}>
      <img
        className={styles.img}
        src={imgUrl || defaultProductImg}
        alt={name}
        onError={handleImgError}
      />
      <div className={styles.content}>
        <p className={styles.name}>{name}</p>
        <p className={styles.price}>{price.toLocaleString()}원</p>
        <div className={styles.favorite}>
          <img
            src={heartInactiveIcon}
            className={styles.favoriteButton}
            alt="좋아요 버튼"
          />
          <span className={styles.favoriteCount}>{favoriteCount}</span>
        </div>
      </div>
    </li>
  );
}
