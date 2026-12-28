import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import CollectionControls from '../components/CollectionControls.jsx';
import SeriesChecklist from '../components/SeriesChecklist.jsx';
import { sortSeries } from '../utils/progress.js';

export default function SearchPage({ series, watched, onToggle, onEdit, onDelete }) {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const visible = useMemo(() => {
    let result = series.filter((item) => item.title.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));
    result = result.filter((item) => (
      filter === 'all' || (filter === 'completed' ? watched[item.id] : !watched[item.id])
    ));
    return sortBy === 'default' ? result : sortSeries(result, sortBy);
  }, [series, query, filter, sortBy, watched]);

  return (
    <main className="page-shell">
      <Link to="/" className="back-link">← Back to collection</Link>
      <section className="search-page-heading">
        <p className="eyebrow"><span className="eyebrow-dot" /> SEARCH YOUR STORIES</p>
        <h1>{query ? <>Results for <span>“{query}”</span></> : <>Find a <span>story.</span></>}</h1>
        <form className="search-page-form" onSubmit={(event) => event.preventDefault()}>
          <span aria-hidden="true">⌕</span>
          <input aria-label="Search series" placeholder="Search every story..." value={query} onChange={(event) => setParams(queryString(event.target.value))} autoFocus />
          {query && <button type="button" onClick={() => setParams({ q: '' })}>Clear</button>}
        </form>
      </section>
      <section className="list-panel">
        <div className="list-heading"><div><p className="eyebrow">ALL SECTIONS</p><h2>{visible.length} {visible.length === 1 ? 'story' : 'stories'} found</h2></div></div>
        <CollectionControls filter={filter} onFilterChange={setFilter} sortBy={sortBy} onSortChange={setSortBy} />
        <SeriesChecklist items={visible} watched={watched} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} emptyMessage={query ? 'Try another title or clear your search to browse every story.' : 'There are no titles in this view yet.'} />
      </section>
    </main>
  );
}

function queryString(value) {
  return value ? { q: value } : {};
}
