const SERIES_KEY = 'thai-gl-watchlist.series.v1';
const WATCHED_KEY = 'thai-gl-watchlist.watched.v1';

function read(key, fallback) {
  const saved = window.localStorage.getItem(key);
  if (saved === null) return fallback;
  try {
    return JSON.parse(saved);
  } catch {
    return fallback;
  }
}

export function loadSeries(initialSeries) {
  return read(SERIES_KEY, initialSeries);
}

export function saveSeries(series) {
  window.localStorage.setItem(SERIES_KEY, JSON.stringify(series));
}

export function loadWatched() {
  return read(WATCHED_KEY, {});
}

export function saveWatched(watched) {
  window.localStorage.setItem(WATCHED_KEY, JSON.stringify(watched));
}
