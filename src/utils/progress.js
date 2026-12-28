export function getProgress(items, watched) {
  const total = items.length;
  const completed = items.reduce((count, item) => count + (watched[item.id] ? 1 : 0), 0);
  const pending = total - completed;
  return {
    total,
    completed,
    pending,
    percentage: total === 0 ? 0 : Math.round((completed / total) * 100),
  };
}

export function sortSeries(items, sortBy) {
  return [...items].sort((a, b) => {
    if (sortBy === 'year') {
      const yearOrder = (a.section === 'upcoming' ? '9999' : a.section)
        .localeCompare(b.section === 'upcoming' ? '9999' : b.section);
      if (yearOrder !== 0) return yearOrder;
    }
    return a.title.localeCompare(b.title, undefined, { sensitivity: 'base' });
  });
}
