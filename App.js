import React, { useState } from "react";
import PdfViewer from "./components/PdfViewer";
import AnalysisText from "./components/AnalysisText";

export default function App() {
  const [highlightTrigger, setHighlightTrigger] = useState(0);

  const triggerHighlight = () => {
    setHighlightTrigger((prev) => prev + 1);
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <PdfViewer highlightTrigger={highlightTrigger} />
      <AnalysisText onHighlight={triggerHighlight} />
    </div>
  );
}
