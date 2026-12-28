export default function StatCard({ label, value, detail, icon, accent = '' }) {
  return (
    <article className={`stat-card ${accent}`}>
      <div className="stat-top"><span>{label}</span><span className="stat-icon">{icon}</span></div>
      <strong>{value}</strong>
      <small>{detail}</small>
    </article>
  );
}
