import './FilterBar.css'

function FilterBar(props) {
  function handleClearClick() {
    props.onSearchTextChange('')
    props.onCategoryChange('All')
    props.onMonthChange('')
  }

  return (
    <div className="filter-bar">
      <label className="filter-bar-label">
        Search
        <input
          type="text"
          value={props.searchText}
          placeholder="Search by title"
          onChange={function (event) { props.onSearchTextChange(event.target.value) }}
        />
      </label>

      <label className="filter-bar-label">
        Category
        <select
          value={props.selectedCategory}
          onChange={function (event) { props.onCategoryChange(event.target.value) }}
        >
          <option value="All">All</option>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Shopping">Shopping</option>
          <option value="Bills">Bills</option>
          <option value="Other">Other</option>
        </select>
      </label>

      <label className="filter-bar-label">
        Month
        <input
          type="month"
          value={props.selectedMonth}
          onChange={function (event) { props.onMonthChange(event.target.value) }}
        />
      </label>

      <button type="button" className="filter-bar-clear" onClick={handleClearClick}>
        Clear Filters
      </button>
    </div>
  )
}

export default FilterBar
