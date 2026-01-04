import React, { useState } from "react";
import "./App.css";

function App() {
  const [code, setCode] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReview = async () => {
    setLoading(true);
    setResponse("");
    try {
      const res = await fetch("http://localhost:5000/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const data = await res.json();
      setResponse(data.result || JSON.stringify(data, null, 2));
    } catch (e) {
      setResponse("Error calling API: " + e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-root">
      <div className="app-card">
        <header className="app-header">
          <h1 className="app-title">AI Code Reviewer</h1>
          <p className="app-subtitle">
            Paste your code, get a review, suggested fixes, and quality scores.
          </p>
        </header>

        <div className="app-layout">
          <div>
            <div className="app-section-title">Your code</div>
            <textarea
              className="code-input"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="// Paste your code here"
            />

            <div className="controls">
              <button
                className="primary-button"
                onClick={handleReview}
                disabled={loading || !code.trim()}
              >
                {loading ? "Reviewing..." : "Review code"}
              </button>
              <span className="status-text">
                {loading ? "Talking to AI…" : "Ready"}
              </span>
            </div>
          </div>

          <div>
            <div className="app-section-title">AI feedback</div>
            <div className="response-box">
              {response ? (
                response
              ) : (
                <span className="response-placeholder">
                  The AI will summarize issues, propose fixes, and rate
                  readability, performance, and best practices here.
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
