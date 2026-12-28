export default function ProgressBar({ percentage, compact = false }) {
  return (
    <div
      className={`progress-track${compact ? ' progress-track-compact' : ''}`}
      role="progressbar"
      aria-label={`${percentage}% completed`}
      aria-valuenow={percentage}
      aria-valuemin="0"
      aria-valuemax="100"
    >
      <span className="progress-fill" style={{ width: `${percentage}%` }} />
    </div>
  );
}
