// src/components/SummaryCards.jsx
import React, { useMemo } from "react";
import { useApp } from "../context/AppContext";
import { uniqueMonths, monthTotals, fmtINR } from "../utils/finance";

export default function SummaryCards() {
  const { transactions } = useApp();

  const latestMonth = useMemo(() => uniqueMonths(transactions)[0] || "", [transactions]);
  const { income, expense, savings } = useMemo(
    () => monthTotals(transactions, latestMonth),
    [transactions, latestMonth]
  );
  const balance = useMemo(
    () => transactions.reduce((s, t) => (t.type === "income" ? s + t.amount : s - t.amount), 0),
    [transactions]
  );

  const cards = [
    { label: "total balance",  value: fmtINR(balance),  color: "var(--accent)", sub: "all time"       },
    { label: "monthly income", value: fmtINR(income),   color: "var(--green)",  sub: "this month"     },
    { label: "monthly expenses",value: fmtINR(expense), color: "var(--red)",    sub: "this month"     },
    { label: "net savings",    value: fmtINR(savings),  color: savings >= 0 ? "var(--green)" : "var(--red)", sub: "income − expenses" },
  ];

  if (transactions.length === 0) {
    return (
      <div className="empty-state section-gap" style={{ padding: "2rem 1rem" }}>
        no transaction data — add some transactions to see your summary
      </div>
    );
  }

  return (
    <div className="grid-4 section-gap">
      {cards.map((c) => (
        <div key={c.label} className="metric-card" style={{ transition: "transform 0.15s" }}
          onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-2px)"}
          onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}>
          <div style={{ fontSize: 11, color: "var(--ink3)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 6 }}>
            {c.label}
          </div>
          <div style={{ fontFamily: "var(--serif)", fontSize: 22, fontWeight: 500, color: c.color, letterSpacing: "-0.5px" }}>
            {c.value}
          </div>
          <div style={{ fontSize: 11, color: "var(--ink3)", marginTop: 4 }}>{c.sub}</div>
        </div>
      ))}
    </div>
  );
}
