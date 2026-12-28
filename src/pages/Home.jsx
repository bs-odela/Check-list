import { Link } from 'react-router-dom';
import YearCard from '../components/YearCard.jsx';
import { getProgress } from '../utils/progress.js';

export default function Home({ sections, series, watched }) {
  const released = series.filter((item) => item.section !== 'upcoming');
  const upcoming = series.filter((item) => item.section === 'upcoming');
  const progress = getProgress(released, watched);
  const cards = sections.map((section) => ({
    ...section,
    items: series.filter((item) => item.section === section.key),
  }));
  const releasedCards = cards.filter((section) => !section.upcoming);
  const upcomingCard = cards.find((section) => section.upcoming);

  return (
    <main className="page-shell">
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> YOUR PERSONAL WATCH JOURNAL</p>
          <h1>Every story.<br /><span>Every feeling.</span></h1>
          <p className="hero-subtitle">Your personal journey through Thai GL stories.</p>
          <div className="hero-actions">
            <Link to="/dashboard" className="button button-primary">Explore dashboard <span>↗</span></Link>
            <a className="text-link" href="#your-collection">Browse collection <span>↓</span></a>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="art-glow" />
          <div className="art-card art-card-back"><span>เรื่องราว</span><i>✦</i></div>
          <div className="art-card art-card-front"><span className="art-label">YOUR STORY SO FAR</span><strong>{progress.completed}<small> / {progress.total}</small></strong><span>chapters watched</span><div className="art-dots">●　●　●　○　○</div></div>
          <span className="floating-heart">♡</span><span className="floating-star">✧</span>
        </div>
        <div className="hero-bottom">
          <span><b>{released.length}</b> released stories</span>
          <span><b>{upcoming.length}</b> stories on the horizon</span>
          <span className="hero-bottom-note">A little corner for the stories we love <i>✦</i></span>
        </div>
      </section>

      <section className="section-block" id="your-collection">
        <div className="section-heading">
          <div><p className="eyebrow">FIND YOUR NEXT STORY</p><h2>Your collection <span className="heading-count">{released.length} titles</span></h2></div>
          <Link className="text-link" to="/dashboard">See your progress <span>↗</span></Link>
        </div>
        <div className="year-grid">
          {releasedCards.map((section) => (
            <YearCard key={section.key} section={section} items={section.items} watched={watched} />
          ))}
        </div>
        <YearCard section={upcomingCard} items={upcomingCard.items} watched={watched} />
      </section>
    </main>
  );
}
