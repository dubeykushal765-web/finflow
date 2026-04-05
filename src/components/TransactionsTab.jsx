// src/components/TransactionsTab.jsx
import React, { useMemo, useState } from "react";
import { useApp } from "../context/AppContext";
import { uniqueMonths, monthLabel, fmtINR } from "../utils/finance";
import { CATEGORIES } from "../data/seedData";
import TransactionModal from "./TransactionModal";
import ConfirmDialog from "./ConfirmDialog";

const CAT_BADGE = {
  Salary: "badge-green", Food: "badge-amber", Transport: "badge-blue",
  Shopping: "badge-purple", Entertainment: "badge-purple", Health: "badge-blue",
  Utilities: "badge-amber", Rent: "badge-red", Other: "badge-blue",
};

export default function TransactionsTab() {
  const {
    transactions, filters, setFilters, clearFilters, hasActiveFilters,
    sort, toggleSort, role, deleteTransaction, exportCSV,
  } = useApp();

  const [showModal,   setShowModal]   = useState(false);
  const [editing,     setEditing]     = useState(null);
  const [confirmId,   setConfirmId]   = useState(null);

  const isAdmin = role === "admin";
  const months  = useMemo(() => uniqueMonths(transactions), [transactions]);

  const filtered = useMemo(() => {
    const q = filters.search.toLowerCase();
    return transactions
      .filter((t) => {
        if (q && !t.desc.toLowerCase().includes(q) && !t.category.toLowerCase().includes(q)) return false;
        if (filters.type     && t.type     !== filters.type)           return false;
        if (filters.category && t.category !== filters.category)       return false;
        if (filters.month    && !t.date.startsWith(filters.month))     return false;
        return true;
      })
      .sort((a, b) => {
        let va = a[sort.field], vb = b[sort.field];
        if (sort.field === "amount") {
          va = a.type === "expense" ? -a.amount : a.amount;
          vb = b.type === "expense" ? -b.amount : b.amount;
        }
        return va > vb ? sort.dir : va < vb ? -sort.dir : 0;
      });
  }, [transactions, filters, sort]);

  const SortIndicator = ({ field }) =>
    sort.field === field
      ? <span style={{ fontSize: 9, marginLeft: 3 }}>{sort.dir === 1 ? "↑" : "↓"}</span>
      : null;

  const setFilter = (key) => (e) => setFilters((f) => ({ ...f, [key]: e.target.value }));
  const openEdit  = (tx)  => { setEditing(tx); setShowModal(true); };
  const openAdd   = ()    => { setEditing(null); setShowModal(true); };
  const closeModal = ()   => { setShowModal(false); setEditing(null); };

  const confirmingTx = confirmId ? transactions.find((t) => t.id === confirmId) : null;

  // Totals for filtered view
  const filteredIncome  = filtered.filter((t) => t.type === "income") .reduce((s, t) => s + t.amount, 0);
  const filteredExpense = filtered.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);

  return (
    <div>
      {/* ── Filter bar ───────────────────────────────────────────────────── */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8, alignItems: "center" }}>
        <input className="form-control" style={{ flex: 1, minWidth: 160 }}
          placeholder="search transactions..."
          value={filters.search} onChange={setFilter("search")} />

        <select className="form-control" style={{ width: "auto" }}
          value={filters.type} onChange={setFilter("type")}>
          <option value="">all types</option>
          <option value="income">income</option>
          <option value="expense">expense</option>
        </select>

        <select className="form-control" style={{ width: "auto" }}
          value={filters.category} onChange={setFilter("category")}>
          <option value="">all categories</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>

        <select className="form-control" style={{ width: "auto" }}
          value={filters.month} onChange={setFilter("month")}>
          <option value="">all months</option>
          {months.map((m) => <option key={m} value={m}>{monthLabel(m)}</option>)}
        </select>

        {hasActiveFilters && (
          <button className="btn" onClick={clearFilters}
            style={{ fontSize: 11, color: "var(--red)", borderColor: "var(--red)" }}>
            clear filters ×
          </button>
        )}

        {isAdmin && <button className="btn btn-primary" onClick={openAdd}>+ add</button>}
        <button className="btn" onClick={() => exportCSV(filtered)}
          title="Export current view as CSV" style={{ fontSize: 11 }}>
          export CSV
        </button>
      </div>

      {/* ── Summary row ──────────────────────────────────────────────────── */}
      <div style={{ display: "flex", gap: 12, marginBottom: "1rem", flexWrap: "wrap" }}>
        <span style={{ fontSize: 11, color: "var(--ink3)" }}>
          {filtered.length} transaction{filtered.length !== 1 ? "s" : ""}
        </span>
        {filtered.length > 0 && (
          <>
            <span style={{ fontSize: 11, color: "var(--green)" }}>
              +{fmtINR(filteredIncome)} income
            </span>
            <span style={{ fontSize: 11, color: "var(--red)" }}>
              −{fmtINR(filteredExpense)} expenses
            </span>
          </>
        )}
      </div>

      {/* ── Table / empty state ───────────────────────────────────────────── */}
      {transactions.length === 0 ? (
        <div className="empty-state">
          <div style={{ fontSize: 32, marginBottom: 12 }}>📭</div>
          <div style={{ marginBottom: 8 }}>no transactions yet</div>
          {isAdmin && (
            <button className="btn btn-primary" onClick={openAdd}>+ add your first transaction</button>
          )}
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <div style={{ fontSize: 32, marginBottom: 12 }}>🔍</div>
          <div style={{ marginBottom: 8 }}>no transactions match your filters</div>
          <button className="btn" onClick={clearFilters}>clear filters</button>
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th onClick={() => toggleSort("date")}>date <SortIndicator field="date" /></th>
                <th onClick={() => toggleSort("desc")}>description <SortIndicator field="desc" /></th>
                <th onClick={() => toggleSort("category")}>category <SortIndicator field="category" /></th>
                <th onClick={() => toggleSort("type")}>type <SortIndicator field="type" /></th>
                <th onClick={() => toggleSort("amount")}>amount <SortIndicator field="amount" /></th>
                {isAdmin && <th style={{ width: 100 }}>actions</th>}
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id}>
                  <td style={{ fontSize: 11, color: "var(--ink3)", whiteSpace: "nowrap" }}>{t.date}</td>
                  <td style={{ maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{t.desc}</td>
                  <td><span className={`badge ${CAT_BADGE[t.category] || "badge-blue"}`}>{t.category}</span></td>
                  <td><span className={`badge ${t.type === "income" ? "badge-green" : "badge-red"}`}>{t.type}</span></td>
                  <td className={t.type === "income" ? "amount-pos" : "amount-neg"}>
                    {t.type === "income" ? "+" : "−"}{fmtINR(t.amount)}
                  </td>
                  {isAdmin && (
                    <td>
                      <div style={{ display: "flex", gap: 4 }}>
                        <button className="btn" style={{ fontSize: 11, padding: "3px 8px" }}
                          onClick={() => openEdit(t)}>edit</button>
                        <button className="btn btn-danger" style={{ fontSize: 11, padding: "3px 8px" }}
                          onClick={() => setConfirmId(t.id)}>del</button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && <TransactionModal onClose={closeModal} existing={editing} />}

      {confirmId && (
        <ConfirmDialog
          message={`Delete "${confirmingTx?.desc}"? This cannot be undone.`}
          onConfirm={() => { deleteTransaction(confirmId); setConfirmId(null); }}
          onCancel={() => setConfirmId(null)}
        />
      )}
    </div>
  );
}
