// src/components/InsightsTab.jsx
import React, { useMemo } from "react";
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { useApp } from "../context/AppContext";
import { expenseByCategory, monthTotals, monthLabel, uniqueMonths, fmtINR } from "../utils/finance";
import { CATEGORY_COLORS } from "../data/seedData";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

const GRID = "rgba(120,115,180,0.1)";
const TICK = "#8888aa";

function InsightCard({ label, value, color, sub }) {
  return (
    <div className="metric-card">
      <div style={{ fontSize: 11, color: "var(--ink3)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 6 }}>
        {label}
      </div>
      <div style={{ fontFamily: "var(--serif)", fontSize: 20, fontWeight: 500, color: color || "var(--ink)", letterSpacing: "-0.5px" }}>
        {value}
      </div>
      {sub && <div style={{ fontSize: 11, color: "var(--ink3)", marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

export default function InsightsTab() {
  const { transactions } = useApp();

  // Dynamically use the latest 3 months present in data
  const allMonths     = useMemo(() => uniqueMonths(transactions).slice(0, 3).reverse(), [transactions]);
  const latestMonth   = allMonths[allMonths.length - 1] || "";
  const prevMonth     = allMonths[allMonths.length - 2] || "";

  const catTotals  = useMemo(() => expenseByCategory(transactions), [transactions]);
  const catLabels  = Object.keys(catTotals).sort((a, b) => catTotals[b] - catTotals[a]);
  const maxCatVal  = catLabels.length ? catTotals[catLabels[0]] : 1;
  const topCat     = catLabels[0] || "—";

  const latest  = useMemo(() => monthTotals(transactions, latestMonth), [transactions, latestMonth]);
  const prev    = useMemo(() => monthTotals(transactions, prevMonth),   [transactions, prevMonth]);

  const savingsRate = latest.income > 0
    ? Math.round(((latest.income - latest.expense) / latest.income) * 100) : 0;
  const expChange   = prev.expense > 0
    ? Math.round(((latest.expense - prev.expense) / prev.expense) * 100)   : 0;

  const largest = transactions.length
    ? transactions.reduce((best, t) => (t.amount > best.amount ? t : best), transactions[0])
    : { amount: 0, desc: "—" };

  const netChanges = allMonths.map((m) => monthTotals(transactions, m).net);

  if (transactions.length === 0) {
    return (
      <div className="empty-state" style={{ marginTop: "3rem" }}>
        <div style={{ fontSize: 32, marginBottom: 12 }}>📊</div>
        <div>no data to analyse yet — add some transactions first</div>
      </div>
    );
  }

  return (
    <div>
      {/* KPI row */}
      <div className="grid-4 section-gap">
        <InsightCard label="top spending category" value={topCat}
          color="var(--accent)" sub={fmtINR(catTotals[topCat] || 0) + " total"} />
        <InsightCard
          label={`${monthLabel(latestMonth)} savings rate`}
          value={savingsRate + "%"}
          color={savingsRate >= 20 ? "var(--green)" : "var(--amber)"}
          sub={savingsRate >= 20 ? "above 20% target ✓" : "below 20% target"} />
        <InsightCard
          label={`expenses vs ${monthLabel(prevMonth) || "prev month"}`}
          value={(expChange > 0 ? "+" : "") + expChange + "%"}
          color={expChange <= 0 ? "var(--green)" : "var(--red)"}
          sub="month-over-month change" />
        <InsightCard label="largest transaction"
          value={fmtINR(largest.amount)} color="var(--blue)" sub={largest.desc} />
      </div>

      <div className="grid-2 section-gap">
        {/* Category horizontal bars */}
        <div className="card">
          <div style={{ fontSize: 12, color: "var(--ink2)", fontWeight: 500, marginBottom: 12 }}>
            category spending breakdown
          </div>
          {catLabels.length === 0
            ? <div className="empty-state">no expense data</div>
            : (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {catLabels.map((c) => {
                  const pct = Math.round((catTotals[c] / maxCatVal) * 100);
                  return (
                    <div key={c} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12 }}>
                      <div style={{ width: 85, textAlign: "right", color: "var(--ink2)", flexShrink: 0,
                        overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c}</div>
                      <div style={{ flex: 1, background: "var(--surface3)", borderRadius: 4, height: 8, overflow: "hidden" }}>
                        <div style={{ width: pct + "%", height: "100%", borderRadius: 4,
                          background: CATEGORY_COLORS[c] || "#888", transition: "width 0.5s ease" }} />
                      </div>
                      <div style={{ width: 80, color: "var(--ink2)", flexShrink: 0, fontSize: 11, textAlign: "right" }}>
                        {fmtINR(catTotals[c])}
                      </div>
                    </div>
                  );
                })}
              </div>
            )
          }
        </div>

        {/* Net savings chart */}
        <div className="card">
          <div style={{ fontSize: 12, color: "var(--ink2)", fontWeight: 500, marginBottom: 12 }}>
            net savings per month
          </div>
          <div style={{ position: "relative", height: 200 }}>
            <Bar
              data={{
                labels: allMonths.map(monthLabel),
                datasets: [{
                  data: netChanges,
                  backgroundColor: netChanges.map((v) => v >= 0 ? "#1d9e75" : "#d85a30"),
                  borderRadius: 4,
                }],
              }}
              options={{
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: false },
                  tooltip: { callbacks: { label: (c) => " " + fmtINR(c.raw) } } },
                scales: {
                  x: { grid: { display: false }, ticks: { color: TICK, font: { size: 11 } } },
                  y: { grid: { color: GRID }, ticks: { color: TICK, font: { size: 11 },
                    callback: (v) => "₹" + Math.round(v / 1000) + "k" } },
                },
              }}
            />
          </div>
        </div>
      </div>

      {/* Monthly comparison table */}
      <div className="card">
        <div style={{ fontSize: 12, color: "var(--ink2)", fontWeight: 500, marginBottom: 12 }}>
          monthly comparison
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>month</th>
                <th>income</th>
                <th>expenses</th>
                <th>net savings</th>
                <th>savings rate</th>
              </tr>
            </thead>
            <tbody>
              {allMonths.map((m) => {
                const { income, expense, net } = monthTotals(transactions, m);
                const rate = income > 0 ? Math.round((net / income) * 100) : 0;
                return (
                  <tr key={m}>
                    <td style={{ fontWeight: 500 }}>{monthLabel(m)}</td>
                    <td className="amount-pos">+{fmtINR(income)}</td>
                    <td className="amount-neg">−{fmtINR(expense)}</td>
                    <td className={net >= 0 ? "amount-pos" : "amount-neg"}>
                      {net >= 0 ? "+" : "−"}{fmtINR(net)}
                    </td>
                    <td>
                      <span className={`badge ${rate >= 20 ? "badge-green" : "badge-amber"}`}>{rate}%</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
