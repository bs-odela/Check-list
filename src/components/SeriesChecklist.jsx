export default function SeriesChecklist({
  items,
  watched,
  onToggle,
  onEdit,
  onDelete,
  emptyMessage = 'No titles match your filters.',
}) {
  if (items.length === 0) return <div className="empty-state"><span>✦</span><h3>Nothing here just yet</h3><p>{emptyMessage}</p></div>;

  return (
    <div className="series-list">
      {items.map((item, index) => {
        const complete = Boolean(watched[item.id]);
        return (
          <article className={`series-row${complete ? ' is-complete' : ''}`} key={item.id}>
            <button
              className="check-button"
              type="button"
              role="checkbox"
              aria-checked={complete}
              aria-label={`${complete ? 'Mark pending' : 'Mark completed'}: ${item.title}`}
              onClick={() => onToggle(item.id)}
            >
              {complete && <span aria-hidden="true">✓</span>}
            </button>
            <span className="series-index">{String(index + 1).padStart(2, '0')}</span>
            <span className="series-title">{item.title}</span>
            <span className={`status-pill${complete ? ' status-done' : ''}`}>{complete ? 'Watched' : 'To watch'}</span>
            <span className="row-actions">
              <button type="button" onClick={() => onEdit(item)} aria-label={`Edit ${item.title}`} title="Edit">✎</button>
              <button type="button" onClick={() => onDelete(item)} aria-label={`Delete ${item.title}`} title="Delete">×</button>
            </span>
          </article>
        );
      })}
    </div>
  );
}
