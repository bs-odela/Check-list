export default function CollectionControls({ filter, onFilterChange, sortBy, onSortChange }) {
  return (
    <div className="collection-controls">
      <div className="filter-tabs" role="group" aria-label="Filter titles">
        {['all', 'completed', 'pending'].map((value) => (
          <button
            key={value}
            className={filter === value ? 'active' : ''}
            onClick={() => onFilterChange(value)}
            type="button"
          >
            {value[0].toUpperCase() + value.slice(1)}
          </button>
        ))}
      </div>
      <label className="sort-control">
        <span>Sort by</span>
        <select value={sortBy} onChange={(event) => onSortChange(event.target.value)} aria-label="Sort titles">
          <option value="default">Catalogue order</option>
          <option value="title">Alphabetical</option>
          <option value="year">Release year</option>
        </select>
      </label>
    </div>
  );
}
