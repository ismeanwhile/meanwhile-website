"use client";

import { useEffect } from "react";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error("Global error boundary caught:", error);
  }, [error]);

  const isDevelopment = process.env.NODE_ENV === "development";
  const errorMessage = isDevelopment
    ? error.message || "A critical error occurred."
    : "A critical error occurred. Please reload the page.";

  return (
    <html lang="en">
      <body
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0d0d0d",
          color: "#fff",
          fontFamily: "system-ui, sans-serif",
          textAlign: "center",
          padding: "2rem",
          margin: 0,
        }}
      >
        <h1 style={{ fontSize: "3rem", fontWeight: 700, margin: 0 }}>Critical Error</h1>
        <p style={{ fontSize: "1rem", color: "#999", marginTop: "1rem" }}>{errorMessage}</p>
        {isDevelopment && error.digest && (
          <p
            style={{
              fontSize: "0.75rem",
              color: "#666",
              marginTop: "1rem",
              fontFamily: "monospace",
            }}
          >
            Digest: {error.digest}
          </p>
        )}
        <button
          onClick={reset}
          style={{
            marginTop: "2rem",
            padding: "0.75rem 2rem",
            backgroundColor: "#fff",
            color: "#0d0d0d",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: 600,
            fontSize: "0.875rem",
          }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
