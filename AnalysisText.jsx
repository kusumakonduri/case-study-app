import React from "react";

export default function AnalysisText({ onHighlight }) {
  return (
    <div style={{ width: "40%", padding: "20px", overflowY: "scroll" }}>
      
      <h2>Analysis</h2>
      <p>
        No extraordinary or one-off items affecting EBITDA were reported in Maersk’s
        Q2 2025 results. Gains or losses from asset sales affect EBIT, not EBITDA.
      </p>

      <h2>Findings</h2>
      <p>
        Page 15 — Condensed Income Statement shows  
        <span 
          style={{ color: "blue", cursor: "pointer", textDecoration: "underline" }}
          onClick={onHighlight}
        >
          <button onClick={onHighlight}>[3]</button>

        </span> 
        Gain on sale of non-current assets = USD 25m.
      </p>
    </div>
  );
}
