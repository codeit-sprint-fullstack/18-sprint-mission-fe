import "../../styles/SearchInput.css";

function SearchInput({ keyword, onChange }) {
  return (
    <div className="search-input-container">
      <input
        type="text"
        className="search-input"
        value={keyword}
        placeholder="검색할 상품을 입력해주세요"
        onChange={onChange}
      />
      <div className="search-icon">
        <img src="/images/icons/ic_search.svg" alt="search" />
      </div>
    </div>
  );
}

export default SearchInput;
