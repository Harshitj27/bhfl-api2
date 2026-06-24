export function DuplicateEdgesSection({ duplicateEdges }) {
  if (!duplicateEdges || duplicateEdges.length === 0) {
    return (
      <div className="result-section">
        <h2>Duplicate Edges</h2>
        <div className="empty-state">
          No duplicate edges found
        </div>
      </div>
    );
  }

  return (
    <div className="result-section">
      <h2>Duplicate Edges ({duplicateEdges.length})</h2>
      <div className="section-content">
        {duplicateEdges.map((edge, index) => (
          <div
            key={index}
            className="hierarchy-item"
            style={{ marginBottom: '8px' }}
          >
            <code style={{ color: '#f57c00' }}>{edge}</code>
          </div>
        ))}
      </div>
    </div>
  );
}
