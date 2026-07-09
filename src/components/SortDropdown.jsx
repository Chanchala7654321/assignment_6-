function SortDropdown({ sort, setSort }) {
    return (
      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="sort-select"
      >
        <option value="">Sort By Price</option>
  
        <option value="low">
          Price : Low → High
        </option>
  
        <option value="high">
          Price : High → Low
        </option>
      </select>
    );
  }
  
  export default SortDropdown;