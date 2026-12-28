import { useEffect, useState } from 'react';
import { sectionOptions } from '../data/seriesData.js';

export default function SeriesForm({ series, onSave, onClose }) {
  const [title, setTitle] = useState(series?.title ?? '');
  const [section, setSection] = useState(series?.section ?? '2026');

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  function submit(event) {
    event.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) return;
    onSave({ title: cleanTitle, section });
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <form className="series-modal" onSubmit={submit} aria-labelledby="series-modal-title">
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close dialog">×</button>
        <p className="eyebrow">YOUR COLLECTION</p>
        <h2 id="series-modal-title">{series ? 'Edit series' : 'Add a series'}</h2>
        <label className="field-label" htmlFor="series-title">Series title</label>
        <input
          id="series-title"
          className="text-input"
          autoFocus
          maxLength="120"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Enter a title..."
          required
        />
        <label className="field-label" htmlFor="series-section">Release section</label>
        <select id="series-section" className="text-input" value={section} onChange={(event) => setSection(event.target.value)}>
          {sectionOptions.map((option) => (
            <option key={option.key} value={option.key}>{option.label}</option>
          ))}
        </select>
        <div className="modal-actions">
          <button type="button" className="button button-quiet" onClick={onClose}>Cancel</button>
          <button type="submit" className="button button-primary">{series ? 'Save changes' : 'Add to collection'}</button>
        </div>
      </form>
    </div>
  );
}
