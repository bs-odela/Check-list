import { Link } from 'react-router-dom';
import ProgressBar from './ProgressBar.jsx';
import { getProgress } from '../utils/progress.js';

export default function YearCard({ section, items, watched }) {
  const progress = getProgress(items, watched);
  const to = section.key === 'upcoming' ? '/upcoming' : `/year/${section.key}`;

  return (
    <Link className={`year-card${section.upcoming ? ' year-card-upcoming' : ''}`} to={to}>
      <div className="year-card-top">
        <span className="year-label">{section.label}</span>
        <span className="card-arrow" aria-hidden="true">↗</span>
      </div>
      <p className="year-count">{progress.total} <span>{progress.total === 1 ? 'title' : 'titles'}</span></p>
      <div className="year-card-stats">
        <span><b>{progress.completed}</b> completed</span>
        <span><b>{progress.pending}</b> pending</span>
      </div>
      <div className="year-progress-copy">
        <span>Progress</span><strong>{progress.percentage}%</strong>
      </div>
      <ProgressBar percentage={progress.percentage} compact />
    </Link>
  );
}
