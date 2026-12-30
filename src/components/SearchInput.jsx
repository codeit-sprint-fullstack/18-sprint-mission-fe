import searchIcon from '../assets/icons/ic-search.svg';
import styles from './SearchInput.module.css';

export default function SearchInput({ value, onChange, placeholder }) {
  return (
    <div className={styles.wrapper}>
      <img
        src={searchIcon}
        alt="검색 아이콘"
        aria-hidden="true"
        className={styles.icon}
      />
      <input
        className={styles.input}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}
