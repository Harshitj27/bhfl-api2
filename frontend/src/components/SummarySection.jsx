export function SummarySection({ summary }) {
  return (
    <div className="summary-box">
      <div className="summary-item">
        <div className="label">Total Trees</div>
        <div className="value">
          {summary?.total_trees ?? 0}
        </div>
      </div>
      <div className="summary-item">
        <div className="label">Total Cycles</div>
        <div className="value">
          {summary?.total_cycles ?? 0}
        </div>
      </div>
      <div className="summary-item">
        <div className="label">Largest Tree Root</div>
        <div className="value">
          {summary?.largest_tree_root ?? 'N/A'}
        </div>
      </div>
    </div>
  );
}
