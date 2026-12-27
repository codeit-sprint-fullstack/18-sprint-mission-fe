import styles from './SortDropdown.module.css';
import { useEffect, useRef, useState } from 'react';
import arrowDownIcon from '../assets/icons/ic-arrow-down.svg';

const SORT_OPTIONS = [
  { value: 'recent', label: '최신순' },
  { value: 'favorite', label: '좋아요순' },
];

export default function SortDropdown({ value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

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
        className={styles.dropdown}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span>{selectOption?.label}</span>
        <img
          src={arrowDownIcon}
          alt=""
          aria-hidden="true"
          className={`${styles.icon} ${isOpen ? styles.open : ''}`}
        />
      </button>
      {isOpen && (
        <ul className={styles.menu}>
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
