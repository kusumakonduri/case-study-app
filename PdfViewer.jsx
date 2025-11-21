import React, { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";

// PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`;

// PDF stored in public folder
const PDF_FILE = "/maersk.pdf";

export default function PdfViewer({ highlightTrigger }) {
  const containerRef = useRef(null);
  const page15Ref = useRef(null);

  const [numPages, setNumPages] = useState(null);
  const [highlightActive, setHighlightActive] = useState(false);

  // Scroll + highlight when triggered
  useEffect(() => {
    if (!numPages) return;

    // Scroll to page 15
    if (page15Ref.current) {
      page15Ref.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }

    // Show yellow highlight
    setHighlightActive(true);

    const timer = setTimeout(() => {
      setHighlightActive(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [highlightTrigger, numPages]);

  // When PDF loads
  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
  }

  // Highlight style
  const highlightStyle = {
    position: "absolute",
    top: "220px",
    left: "50px",
    width: "420px",
    height: "30px",
    background: "rgba(255, 255, 0, 0.45)",
    borderRadius: "4px",
    pointerEvents: "none",
    transition: "opacity 0.3s ease",
    opacity: highlightActive ? 1 : 0,
  };

  return (
    <div
      ref={containerRef}
      style={{
        width: "62%",
        height: "100vh",
        overflowY: "auto",
        padding: "12px",
        background: "#f8f9fb",
        borderRight: "1px solid #ddd",
      }}
    >
      <h3 style={{ marginBottom: "10px" }}>Maersk Q2 2025 PDF</h3>

      <Document
        file={PDF_FILE}
        onLoadSuccess={onDocumentLoadSuccess}
        loading={<p>Loading PDF...</p>}
      >
        {Array.from(new Array(numPages || 1), (el, index) => {
          const pageNumber = index + 1;
          const isPage15 = pageNumber === 15;

          return (
            <div
              key={pageNumber}
              ref={isPage15 ? page15Ref : null}
              style={{ position: "relative", marginBottom: "18px" }}
            >
              <Page
                pageNumber={pageNumber}
                width={800}
                loading={<p>Loading page {pageNumber}...</p>}
              />

              {isPage15 && <div style={highlightStyle} />}
            </div>
          );
        })}
      </Document>
    </div>
  );
}
