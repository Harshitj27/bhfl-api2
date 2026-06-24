function formatTree(tree, indent = '') {
  if (!tree || Object.keys(tree).length === 0) {
    return '';
  }

  let output = '';
  const keys = Object.keys(tree);

  keys.forEach((key, index) => {
    const isLast = index === keys.length - 1;
    const prefix = isLast ? '└── ' : '├── ';
    const nextIndent = isLast ? '    ' : '│   ';

    output += indent + prefix + key + '\n';

    if (tree[key] && Object.keys(tree[key]).length > 0) {
      output += formatTree(tree[key], indent + nextIndent);
    }
  });

  return output;
}

export function HierarchySection({ hierarchies }) {
  if (!hierarchies || hierarchies.length === 0) {
    return (
      <div className="result-section">
        <h2>Hierarchies</h2>
        <div className="empty-state">
          No hierarchies found in the input data
        </div>
      </div>
    );
  }

  return (
    <div className="result-section">
      <h2>Hierarchies ({hierarchies.length})</h2>
      <div className="section-content">
        {hierarchies.map((hierarchy, index) => (
          <div key={index} className="hierarchy-item">
            <h4>
              Root: {hierarchy.root}
              {hierarchy.has_cycle && (
                <span className="cycle-badge">Cyclic</span>
              )}
            </h4>
            <div className="tree-display">
              {hierarchy.root}
              {'\n'}
              {formatTree(hierarchy.tree[hierarchy.root])}
            </div>
            {hierarchy.depth !== undefined && (
              <div className="depth-info">
                Depth: {hierarchy.depth}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
