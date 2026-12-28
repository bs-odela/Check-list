import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import CollectionControls from '../components/CollectionControls.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import SeriesChecklist from '../components/SeriesChecklist.jsx';
import { getProgress, sortSeries } from '../utils/progress.js';

export default function YearPage({ sections, series, watched, onToggle, onEdit, onDelete, onReset }) {
  const { year } = useParams();
  const section = sections.find((item) => item.key === year);
  const items = series.filter((item) => item.section === year);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const progress = getProgress(items, watched);
  const visible = useMemo(() => {
    const filtered = items.filter((item) => (
      filter === 'all' || (filter === 'completed' ? watched[item.id] : !watched[item.id])
    ));
    return sortBy === 'default' ? filtered : sortSeries(filtered, sortBy);
  }, [items, filter, sortBy, watched]);

  if (!section || section.upcoming) return <main className="page-shell"><div className="empty-state page-empty"><span>404</span><h3>Section not found</h3><Link to="/">Back to collection</Link></div></main>;

  function reset() {
    if (window.confirm(`Reset progress for ${section.label}? This will mark all ${items.length} titles as pending.`)) {
      onReset(year);
    }
  }

  return (
    <main className="page-shell">
      <Link to="/" className="back-link">← Back to collection</Link>
      <section className="year-hero">
        <div className="year-hero-content">
          <p className="eyebrow"><span className="eyebrow-dot" /> RELEASED COLLECTION</p>
          <h1>{section.label}<span> Thai GL</span></h1>
          <p className="muted">{progress.total} stories in this chapter of your watch journey.</p>
        </div>
        <button className="button button-outline" onClick={reset}>↺ Reset progress</button>
      </section>
      <section className="progress-panel">
        <div className="progress-panel-top">
          <div><span className="eyebrow">YOUR {section.label.toUpperCase()} PROGRESS</span><h2>{progress.completed} <span>/ {progress.total}</span> <small>Completed</small></h2></div>
          <strong className="progress-percent">{progress.percentage}<small>%</small></strong>
        </div>
        <ProgressBar percentage={progress.percentage} />
        <div className="progress-panel-bottom"><span><i className="legend-dot done-dot" /> {progress.completed} completed</span><span><i className="legend-dot pending-dot" /> {progress.pending} pending</span><span className="progress-caption">{progress.percentage}% of your stories watched</span></div>
      </section>
      <section className="list-panel">
        <div className="list-heading"><div><p className="eyebrow">THE WATCHLIST</p><h2>All stories <span className="heading-count">{items.length}</span></h2></div></div>
        <CollectionControls filter={filter} onFilterChange={setFilter} sortBy={sortBy} onSortChange={setSortBy} />
        <SeriesChecklist items={visible} watched={watched} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
      </section>
    </main>
  );
}
