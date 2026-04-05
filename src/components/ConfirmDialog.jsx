// src/components/ConfirmDialog.jsx
import React, { useEffect } from "react";

export default function ConfirmDialog({ message, onConfirm, onCancel }) {
  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onCancel(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onCancel]);

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => { if (e.target === e.currentTarget) onCancel(); }}
    >
      <div className="modal-box" style={{ maxWidth: 320 }}>
        <h3 style={{ marginBottom: "0.75rem" }}>confirm delete</h3>
        <p style={{ fontSize: 13, color: "var(--ink2)", marginBottom: "1.25rem", lineHeight: 1.6 }}>
          {message}
        </p>
        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
          <button className="btn" onClick={onCancel}>cancel</button>
          <button className="btn btn-danger" onClick={onConfirm}>delete</button>
        </div>
      </div>
    </div>
  );
}
