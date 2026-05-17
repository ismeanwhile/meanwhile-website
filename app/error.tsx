"use client";

import { useEffect } from "react";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("Error boundary caught:", error);
  }, [error]);

  const isDevelopment = process.env.NODE_ENV === "development";
  const errorMessage = isDevelopment
    ? error.message || "An unexpected error occurred."
    : "An unexpected error occurred. Please try again.";

  return (
    <div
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
      }}
    >
      <h1 style={{ fontSize: "3rem", fontWeight: 700, margin: 0 }}>Something went wrong</h1>
      <p style={{ fontSize: "1rem", color: "#999", marginTop: "1rem" }}>{errorMessage}</p>
      {isDevelopment && error.digest && (
        <p
          style={{ fontSize: "0.75rem", color: "#666", marginTop: "1rem", fontFamily: "monospace" }}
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
    </div>
  );
}
