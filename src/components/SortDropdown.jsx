import { useState } from "react";
import Polygon from "../assets/Polygon.svg";
import sortIcon from "../assets/sortIcon.svg";
const SORT_ORDER = [
  { value: "recent", label: "최신순" },
  { value: "favorite", label: "좋아요순" },
];
function SortDropdown({ order, onOrderChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const selectLabel = SORT_ORDER.find((option) => option.value === order);
  /* 정렬 */
  const selectOption = (value) => {
    onOrderChange(value);
    setIsOpen(false);
  };
  return (
    <div className="drop-down">
      {/* outline */}
      <button
        className="drop-btn"
        value={order}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className="drop-label">{selectLabel?.label}</span>
        <img
          className={`polygon ${isOpen ? "active" : ""}`}
          src={Polygon}
          alt="polygon"
        />
        <img className="sort-icon" src={sortIcon} alt="sort-icon" />
      </button>
      {/* inline */}
      <ul className={`${isOpen ? "active" : ""}`}>
        {SORT_ORDER.map((option) => (
          <li key={option.value}>
            <button onClick={() => selectOption(option.value)}>
              {option.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default SortDropdown;
