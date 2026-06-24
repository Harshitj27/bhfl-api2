import { useState } from 'react';
import { submitData } from './services/api';
import { HierarchySection } from './components/HierarchySection';
import { InvalidEntriesSection } from './components/InvalidEntriesSection';
import { DuplicateEdgesSection } from './components/DuplicateEdgesSection';
import { SummarySection } from './components/SummarySection';

function App() {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async () => {
    if (!input.trim()) {
      setError('Please enter at least one edge');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const edges = input
        .split('\n')
        .map((line) => line.trim())
        .filter((line) => line.length > 0);

      const data = await submitData(edges);
      setResponse(data);
    } catch (err) {
      setError(err.message);
      setResponse(null);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setInput('');
    setResponse(null);
    setError(null);
  };

  return (
    <div className="container">
      <div className="header">
        <h1>BFHL Hierarchy Builder</h1>
        <p>Build hierarchies from node edges</p>
      </div>

      <div className="content">
        <div className="input-section">
          <label htmlFor="input">
            Enter Node Edges (one per line)
          </label>
          <textarea
            id="input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`A->B\nA->C\nB->D`}
            disabled={loading}
          />
          <div className="hint">
            Format: X-&gt;Y where X and Y are uppercase letters
            (A-Z)
          </div>
        </div>

        <div className="button-group">
          <button
            className="submit-btn"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? 'Processing...' : 'Submit'}
          </button>
          <button
            className="clear-btn"
            onClick={handleClear}
            disabled={loading}
          >
            Clear
          </button>
        </div>

        {loading && (
          <div className="loading">
            Processing your data...
          </div>
        )}

        {error && (
          <div className="error-alert">
            <h3>Error</h3>
            <p>{error}</p>
          </div>
        )}

        {response && (
          <>
            <div className="success-message">
              ✓ Data processed successfully
            </div>

            <div>
              <h3 style={{ marginBottom: '12px' }}>
                API Response:
              </h3>
              <div
                style={{
                  background: '#f5f5f5',
                  padding: '12px',
                  borderRadius: '6px',
                  marginBottom: '20px',
                  maxHeight: '200px',
                  overflowY: 'auto',
                  fontSize: '0.9rem',
                }}
              >
                <pre>
                  {JSON.stringify(
                    {
                      user_id: response.user_id,
                      email_id: response.email_id,
                      college_roll_number:
                        response.college_roll_number,
                    },
                    null,
                    2
                  )}
                </pre>
              </div>
            </div>

            <div className="results-container">
              <HierarchySection
                hierarchies={response.hierarchies}
              />
              <InvalidEntriesSection
                invalidEntries={response.invalid_entries}
              />
              <DuplicateEdgesSection
                duplicateEdges={response.duplicate_edges}
              />
              <SummarySection summary={response.summary} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
