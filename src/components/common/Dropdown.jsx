import { useEffect, useRef, useState } from "react";
import "../../styles/Dropdown.css";
import { useDevice } from "../../contexts/DeviceProvider";

function Dropdown({ orderBy, onClickOrderBy }) {
  const [isOpen, setIsOpen] = useState(false);
  const { device, DEVICE } = useDevice();
  const dropdownRef = useRef();

  const handleClickDropdown = () => {
    setIsOpen((prev) => !prev);
  };

  const handleClickDropdownItem = (order) => {
    onClickOrderBy(order);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);

    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <div className="dropdown" ref={dropdownRef}>
      <button className="dropdown-button" onClick={handleClickDropdown}>
        {device === DEVICE.MOBILE ? (
          <img
            className="dropdown-mobile"
            src="/images/icons/ic_sort.svg"
            alt="dropdown"
          />
        ) : (
          <>
            {orderBy === "recent" ? "최신순" : "좋아요순"}
            <img
              className="dropdown-arrow"
              src="/images/icons/ic_arrow_down.svg"
              alt="dropdown"
            />
          </>
        )}
      </button>

      {isOpen && (
        <ul className="dropdown-contents">
          <li
            className="dropdown-item"
            onClick={() => handleClickDropdownItem("recent")}
          >
            최신순
          </li>
          <li
            className="dropdown-item"
            onClick={() => handleClickDropdownItem("favorite")}
          >
            좋아요순
          </li>
        </ul>
      )}
    </div>
  );
}

export default Dropdown;
