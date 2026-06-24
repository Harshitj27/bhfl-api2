export function InvalidEntriesSection({ invalidEntries }) {
  if (!invalidEntries || invalidEntries.length === 0) {
    return (
      <div className="result-section">
        <h2>Invalid Entries</h2>
        <div className="empty-state">
          All entries are valid
        </div>
      </div>
    );
  }

  return (
    <div className="result-section">
      <h2>Invalid Entries ({invalidEntries.length})</h2>
      <div className="section-content">
        {invalidEntries.map((entry, index) => (
          <div
            key={index}
            className="hierarchy-item"
            style={{ marginBottom: '8px' }}
          >
            <code style={{ color: '#d32f2f' }}>{entry}</code>
          </div>
        ))}
      </div>
    </div>
  );
}
