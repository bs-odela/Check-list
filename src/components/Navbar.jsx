import { NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Navbar({ onAddSeries }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  function submitSearch(event) {
    event.preventDefault();
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  }

  return (
    <header className="navbar">
      <div className="nav-inner">
        <NavLink className="brand" to="/" aria-label="Thai GL Watchlist home">
          <span className="brand-mark">GL</span>
          <span>Thai GL <b>Watchlist</b><i>🇹🇭</i></span>
        </NavLink>
        <form className="nav-search" onSubmit={submitSearch} role="search">
          <span aria-hidden="true">⌕</span>
          <input
            aria-label="Search all titles"
            placeholder="Search every story..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <button type="submit" aria-label="Submit search">↵</button>
        </form>
        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/" end>Collection</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/upcoming">Upcoming</NavLink>
        </nav>
        <button className="button button-primary nav-add" onClick={onAddSeries}>
          <span aria-hidden="true">＋</span> Add Series
        </button>
      </div>
    </header>
  );
}
