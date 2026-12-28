import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import CollectionControls from '../components/CollectionControls.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import SeriesChecklist from '../components/SeriesChecklist.jsx';
import { getProgress, sortSeries } from '../utils/progress.js';

export default function UpcomingPage({ series, watched, onToggle, onEdit, onDelete }) {
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const items = series.filter((item) => item.section === 'upcoming');
  const progress = getProgress(items, watched);
  const visible = useMemo(() => {
    const filtered = items.filter((item) => (
      filter === 'all' || (filter === 'completed' ? watched[item.id] : !watched[item.id])
    ));
    return sortBy === 'default' ? filtered : sortSeries(filtered, sortBy);
  }, [items, filter, sortBy, watched]);

  return (
    <main className="page-shell">
      <Link to="/" className="back-link">← Back to collection</Link>
      <section className="year-hero upcoming-hero">
        <div className="year-hero-content">
          <p className="eyebrow"><span className="eyebrow-dot pink-dot" /> ON THE HORIZON</p>
          <h1>Upcoming<span> Projects</span></h1>
          <p className="muted">Stories we can't wait to welcome. Tracked separately from your released collection.</p>
        </div>
        <span className="upcoming-sparkle" aria-hidden="true">✦</span>
      </section>
      <section className="progress-panel">
        <div className="progress-panel-top">
          <div><span className="eyebrow">UPCOMING PROJECTS PROGRESS</span><h2>{progress.completed} <span>/ {progress.total}</span> <small>Marked watched</small></h2></div>
          <strong className="progress-percent">{progress.percentage}<small>%</small></strong>
        </div>
        <ProgressBar percentage={progress.percentage} />
        <div className="progress-panel-bottom"><span><i className="legend-dot done-dot" /> {progress.completed} marked watched</span><span><i className="legend-dot pending-dot" /> {progress.pending} on your radar</span><span className="progress-caption">Not included in released stats</span></div>
      </section>
      <section className="list-panel">
        <div className="list-heading"><div><p className="eyebrow">WHAT'S NEXT</p><h2>The watch-ahead list <span className="heading-count">{items.length}</span></h2></div></div>
        <CollectionControls filter={filter} onFilterChange={setFilter} sortBy={sortBy} onSortChange={setSortBy} />
        <SeriesChecklist items={visible} watched={watched} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
      </section>
    </main>
  );
}
