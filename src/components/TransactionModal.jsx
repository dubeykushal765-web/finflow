// src/components/TransactionModal.jsx
import React, { useState, useEffect, useCallback } from "react";
import { useApp } from "../context/AppContext";
import { CATEGORIES } from "../data/seedData";

const EMPTY = {
  desc: "", amount: "", type: "expense", category: "Food",
  date: new Date().toISOString().slice(0, 10),
};

export default function TransactionModal({ onClose, existing }) {
  const { addTransaction, editTransaction } = useApp();
  const [form, setForm] = useState(existing ? { ...existing, amount: String(existing.amount) } : EMPTY);
  const [error, setError] = useState("");

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSave = useCallback(() => {
    if (!form.desc.trim())                          return setError("description is required");
    if (!form.amount || isNaN(+form.amount) || +form.amount <= 0)
                                                    return setError("enter a valid positive amount");
    if (!form.date)                                 return setError("date is required");
    setError("");
    const tx = { ...form, amount: parseFloat(form.amount) };
    if (existing) editTransaction(tx);
    else          addTransaction(tx);
    onClose();
  }, [form, existing, addTransaction, editTransaction, onClose]);

  // Submit on Enter (but not in textareas)
  useEffect(() => {
    const handler = (e) => { if (e.key === "Enter" && e.target.tagName !== "TEXTAREA") handleSave(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [handleSave]);

  return (
    <div className="modal-backdrop"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-box">
        <h3 style={{ marginBottom: "1rem" }}>
          {existing ? "edit transaction" : "add transaction"}
        </h3>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div>
            <label className="form-label">description</label>
            <input className="form-control" value={form.desc} onChange={set("desc")}
              placeholder="e.g. Grocery shopping" autoFocus />
          </div>
          <div>
            <label className="form-label">amount (₹)</label>
            <input className="form-control" type="number" value={form.amount}
              onChange={set("amount")} placeholder="0.00" min="0" step="0.01" />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <label className="form-label">type</label>
              <select className="form-control" value={form.type} onChange={set("type")}>
                <option value="expense">expense</option>
                <option value="income">income</option>
              </select>
            </div>
            <div>
              <label className="form-label">category</label>
              <select className="form-control" value={form.category} onChange={set("category")}>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="form-label">date</label>
            <input className="form-control" type="date" value={form.date} onChange={set("date")} />
          </div>
        </div>

        {error && (
          <p style={{ color: "var(--red)", fontSize: 11, marginTop: 10 }}>{error}</p>
        )}

        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: "1rem" }}>
          <button className="btn" onClick={onClose}>cancel</button>
          <button className="btn btn-primary" onClick={handleSave}>
            {existing ? "save changes" : "add transaction"}
          </button>
        </div>

        <p style={{ fontSize: 11, color: "var(--ink3)", marginTop: 8, textAlign: "right" }}>
          press Esc to cancel · Enter to save
        </p>
      </div>
    </div>
  );
}
