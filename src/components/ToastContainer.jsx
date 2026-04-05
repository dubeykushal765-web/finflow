// src/components/ToastContainer.jsx
import React from "react";

export default function ToastContainer({ toasts }) {
  if (!toasts.length) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: 24,
        right: 24,
        display: "flex",
        flexDirection: "column",
        gap: 8,
        zIndex: 500,
        pointerEvents: "none",
      }}
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          style={{
            fontFamily: "var(--mono)",
            fontSize: 12,
            padding: "10px 16px",
            borderRadius: 8,
            background: t.type === "error" ? "var(--red)" : t.type === "warning" ? "var(--amber)" : "#1d9e75",
            color: "#fff",
            boxShadow: "0 4px 16px rgba(0,0,0,0.18)",
            animation: "toastIn 0.2s ease",
            maxWidth: 280,
          }}
        >
          {t.message}
        </div>
      ))}
      <style>{`
        @keyframes toastIn {
          from { transform: translateY(12px); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
      `}</style>
    </div>
  );
}
