import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import SeriesForm from './components/SeriesForm.jsx';
import { initialSeries, sections } from './data/seriesData.js';
import DashboardPage from './pages/DashboardPage.jsx';
import Home from './pages/Home.jsx';
import SearchPage from './pages/SearchPage.jsx';
import UpcomingPage from './pages/UpcomingPage.jsx';
import YearPage from './pages/YearPage.jsx';
import { loadSeries, loadWatched, saveSeries, saveWatched } from './utils/storage.js';

export default function App() {
  const [series, setSeries] = useState(() => loadSeries(initialSeries));
  const [watched, setWatched] = useState(loadWatched);
  const [formState, setFormState] = useState(null);
  const location = useLocation();

  useEffect(() => {
    saveSeries(series);
  }, [series]);
  useEffect(() => {
    saveWatched(watched);
  }, [watched]);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  function toggleWatched(id) {
    setWatched((current) => ({ ...current, [id]: !current[id] }));
  }

  function saveEntry(values) {
    if (formState?.item) {
      setSeries((current) => current.map((item) => (
        item.id === formState.item.id ? { ...item, ...values } : item
      )));
    } else {
      const id = `custom-${globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`}`;
      setSeries((current) => [...current, { ...values, id, custom: true }]);
    }
    setFormState(null);
  }

  function deleteEntry(item) {
    if (window.confirm(`Delete “${item.title}” from your collection? This cannot be undone.`)) {
      setSeries((current) => current.filter((entry) => entry.id !== item.id));
      setWatched((current) => {
        const next = { ...current };
        delete next[item.id];
        return next;
      });
    }
  }

  function resetSection(section) {
    const ids = series.filter((item) => item.section === section).map((item) => item.id);
    setWatched((current) => {
      const next = { ...current };
      ids.forEach((id) => delete next[id]);
      return next;
    });
  }

  const handlers = {
    watched,
    onToggle: toggleWatched,
    onEdit: (item) => setFormState({ item }),
    onDelete: deleteEntry,
  };

  return (
    <div className="app-shell">
      <div className="ambient ambient-left" /><div className="ambient ambient-right" />
      <Navbar onAddSeries={() => setFormState({ item: null })} />
      <Routes>
        <Route path="/" element={<Home sections={sections} series={series} watched={watched} />} />
        <Route path="/year/:year" element={<YearPage sections={sections} series={series} {...handlers} onReset={resetSection} />} />
        <Route path="/upcoming" element={<UpcomingPage series={series} {...handlers} />} />
        <Route path="/dashboard" element={<DashboardPage sections={sections} series={series} watched={watched} />} />
        <Route path="/search" element={<SearchPage series={series} {...handlers} />} />
        <Route path="*" element={<Home sections={sections} series={series} watched={watched} />} />
      </Routes>
      <footer className="site-footer">
        <span className="footer-brand"><span className="brand-mark">GL</span> Thai GL Watchlist <span>🇹🇭</span></span>
        <span>Made for the stories that stay with us <i>♡</i></span>
      </footer>
      {formState && <SeriesForm key={formState.item?.id ?? 'new'} series={formState.item} onSave={saveEntry} onClose={() => setFormState(null)} />}
    </div>
  );
}
