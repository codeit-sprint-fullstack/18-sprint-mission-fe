import styles from './SortDropdown.module.css';
import { useEffect, useRef, useState } from 'react';
import arrowDownIcon from '../assets/icons/ic-arrow-down.svg';
import sortIcon from '../assets/icons/ic-sort.svg';

const SORT_OPTIONS = [
  { value: 'recent', label: '최신순' },
  { value: 'favorite', label: '좋아요순' },
];

export default function SortDropdown({ value, onChange, variant = 'default' }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const isIconOnly = variant === 'icon';
  const selectOption = SORT_OPTIONS.find((option) => option.value === value);

  const handleSelect = (newValue) => {
    onChange(newValue);
    setIsOpen(false);
  };

  // 드롭다운 바깥 영역 클릭 시 닫기
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  return (
    <div className={styles.container} ref={dropdownRef}>
      <button
        type="button"
        className={`${styles.dropdown} ${isIconOnly ? styles.iconButton : ''}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isIconOnly ? '정렬 옵션 선택' : undefined}
      >
        {isIconOnly ? (
          <img
            src={sortIcon}
            alt=""
            aria-hidden="true"
            className={styles.icon}
          />
        ) : (
          <>
            <span>{selectOption?.label}</span>
            <img
              src={arrowDownIcon}
              alt=""
              aria-hidden="true"
              className={`${styles.icon} ${isOpen ? styles.open : ''}`}
            />
          </>
        )}
      </button>
      {isOpen && (
        <ul className={`${styles.menu} ${isIconOnly ? styles.iconMenu : ''}`}>
          {SORT_OPTIONS.map((option) => (
            <li key={option.value}>
              <button
                type="button"
                className={styles.option}
                onClick={() => handleSelect(option.value)}
              >
                {option.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
