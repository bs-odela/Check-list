import { Link } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar.jsx';
import StatCard from '../components/StatCard.jsx';
import { getProgress } from '../utils/progress.js';

export default function DashboardPage({ sections, series, watched }) {
  const released = series.filter((item) => item.section !== 'upcoming');
  const upcoming = series.filter((item) => item.section === 'upcoming');
  const overall = getProgress(released, watched);
  const upcomingProgress = getProgress(upcoming, watched);

  return (
    <main className="page-shell">
      <section className="dashboard-heading">
        <div><p className="eyebrow"><span className="eyebrow-dot" /> YOUR WATCH JOURNEY</p><h1>The story <span>so far.</span></h1><p className="muted">A little look at everything you've watched and loved.</p></div>
        <Link className="button button-outline" to="/">← Collection</Link>
      </section>
      <div className="stats-grid">
        <StatCard label="Released collection" value={overall.total} detail="stories to discover" icon="✦" accent="stat-violet" />
        <StatCard label="Completed" value={overall.completed} detail={`${overall.percentage}% of your collection`} icon="✓" accent="stat-pink" />
        <StatCard label="Still to watch" value={overall.pending} detail="stories waiting for you" icon="♡" />
        <StatCard label="Upcoming projects" value={upcomingProgress.total} detail={`${upcomingProgress.completed} marked watched · separate list`} icon="✧" accent="stat-blue" />
      </div>
      <section className="list-panel dashboard-breakdown">
        <div className="list-heading"><div><p className="eyebrow">BY RELEASE YEAR</p><h2>Your chapters</h2></div><span className="overall-chip">{overall.completed} / {overall.total} completed</span></div>
        <div className="breakdown-list">
          {sections.filter((section) => !section.upcoming).map((section) => {
            const items = series.filter((item) => item.section === section.key);
            const progress = getProgress(items, watched);
            return (
              <Link className="breakdown-row" key={section.key} to={`/year/${section.key}`}>
                <span className="breakdown-year">{section.label}</span>
                <ProgressBar percentage={progress.percentage} compact />
                <span className="breakdown-count">{progress.completed}<i> / {progress.total}</i></span>
                <strong className="breakdown-percent">{progress.percentage}%</strong>
                <span className="breakdown-arrow">↗</span>
              </Link>
            );
          })}
          <Link className="breakdown-row" to="/upcoming">
            <span className="breakdown-year">Upcoming</span>
            <ProgressBar percentage={upcomingProgress.percentage} compact />
            <span className="breakdown-count">{upcomingProgress.completed}<i> / {upcomingProgress.total}</i></span>
            <strong className="breakdown-percent">{upcomingProgress.percentage}%</strong>
            <span className="breakdown-arrow">↗</span>
          </Link>
        </div>
      </section>
      <section className="overall-progress-card">
        <div><p className="eyebrow">YOUR OVERALL PROGRESS</p><h2>{overall.percentage}<small>%</small> <span>of all released stories completed</span></h2></div>
        <ProgressBar percentage={overall.percentage} />
        <p className="muted">{overall.pending ? `${overall.pending} more ${overall.pending === 1 ? 'story' : 'stories'} to make it through your list.` : 'You have watched your entire released collection. What a journey!'}</p>
      </section>
    </main>
  );
}
