// src/components/ChartPanel.jsx
import React, { useMemo } from "react";
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement, LineElement,
  BarElement, ArcElement, Tooltip, Legend, Filler,
} from "chart.js";
import { Line, Bar, Doughnut } from "react-chartjs-2";
import { useApp } from "../context/AppContext";
import { expenseByCategory, monthTotals, monthLabel } from "../utils/finance";
import { CATEGORY_COLORS } from "../data/seedData";

ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement,
  BarElement, ArcElement, Tooltip, Legend, Filler
);

const GRID    = "rgba(120,115,180,0.1)";
const TICK    = "#8888aa";
const MONTHS  = ["2026-01", "2026-02", "2026-03"];

function ChartCard({ title, children }) {
  return (
    <div className="card section-gap">
      <div style={{ fontSize: 12, color: "var(--ink2)", fontWeight: 500, marginBottom: 12 }}>
        {title}
      </div>
      {children}
    </div>
  );
}

export default function ChartPanel() {
  const { transactions } = useApp();

  /* Balance trend (static approximation for 6 months) */
  const balanceTrend = useMemo(() => {
    const running = ["2025-10","2025-11","2025-12","2026-01","2026-02","2026-03"].map((m) => {
      const relevant = transactions.filter((t) => t.date.slice(0, 7) <= m);
      return relevant.reduce((s, t) => (t.type === "income" ? s + t.amount : s - t.amount), 0);
    });
    return running;
  }, [transactions]);

  /* Category spending */
  const catData = useMemo(() => expenseByCategory(transactions), [transactions]);
  const catLabels = Object.keys(catData).sort((a, b) => catData[b] - catData[a]);
  const catValues = catLabels.map((c) => catData[c]);
  const catColors = catLabels.map((c) => CATEGORY_COLORS[c] || "#888");

  /* Monthly income vs expense */
  const monthlyData = useMemo(
    () => MONTHS.map((m) => monthTotals(transactions, m)),
    [transactions]
  );

  const baseOpts = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { color: GRID }, ticks: { color: TICK, font: { size: 11, family: "'DM Mono'" } } },
      y: { grid: { color: GRID }, ticks: { color: TICK, font: { size: 11, family: "'DM Mono'" } } },
    },
  };

  return (
    <>
      <div className="grid-2 section-gap">
        {/* Trend */}
        <ChartCard title="balance trend (6 months)">
          <div style={{ position: "relative", height: 200 }}>
            <Line
              data={{
                labels: ["Oct","Nov","Dec","Jan","Feb","Mar"],
                datasets: [{
                  label: "Balance",
                  data: balanceTrend,
                  borderColor: "#7f77dd",
                  backgroundColor: "rgba(127,119,221,0.1)",
                  fill: true,
                  tension: 0.4,
                  pointRadius: 3,
                  pointBackgroundColor: "#7f77dd",
                }],
              }}
              options={{
                ...baseOpts,
                scales: {
                  ...baseOpts.scales,
                  y: {
                    ...baseOpts.scales.y,
                    ticks: {
                      ...baseOpts.scales.y.ticks,
                      callback: (v) => "₹" + Math.round(v / 1000) + "k",
                    },
                  },
                },
              }}
            />
          </div>
        </ChartCard>

        {/* Category donut */}
        <ChartCard title="spending by category">
          {/* Custom legend */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 12px", marginBottom: 10 }}>
            {catLabels.map((c, i) => {
              const pct = Math.round((catValues[i] / catValues.reduce((a, v) => a + v, 0)) * 100);
              return (
                <span key={c} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: "var(--ink2)" }}>
                  <span style={{ width: 10, height: 10, borderRadius: 2, background: catColors[i], flexShrink: 0 }} />
                  {c} {pct}%
                </span>
              );
            })}
          </div>
          <div style={{ position: "relative", height: 160 }}>
            <Doughnut
              data={{
                labels: catLabels,
                datasets: [{ data: catValues, backgroundColor: catColors, borderWidth: 0 }],
              }}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                cutout: "65%",
                plugins: {
                  legend: { display: false },
                  tooltip: { callbacks: { label: (c) => " ₹" + Math.round(c.raw).toLocaleString("en-IN") } },
                },
              }}
            />
          </div>
        </ChartCard>
      </div>

      {/* Monthly income vs expenses */}
      <ChartCard title="monthly income vs expenses">
        {/* Custom legend */}
        <div style={{ display: "flex", gap: 16, marginBottom: 10 }}>
          {[["income","#1d9e75"],["expenses","#d85a30"]].map(([label, color]) => (
            <span key={label} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: "var(--ink2)" }}>
              <span style={{ width: 10, height: 10, borderRadius: 2, background: color }} />
              {label}
            </span>
          ))}
        </div>
        <div style={{ position: "relative", height: 180 }}>
          <Bar
            data={{
              labels: MONTHS.map(monthLabel),
              datasets: [
                { label: "Income",   data: monthlyData.map((m) => m.income),  backgroundColor: "#1d9e75" },
                { label: "Expenses", data: monthlyData.map((m) => m.expense), backgroundColor: "#d85a30" },
              ],
            }}
            options={{
              ...baseOpts,
              scales: {
                x: { ...baseOpts.scales.x, grid: { display: false } },
                y: {
                  ...baseOpts.scales.y,
                  ticks: { ...baseOpts.scales.y.ticks, callback: (v) => "₹" + Math.round(v / 1000) + "k" },
                },
              },
            }}
          />
        </div>
      </ChartCard>
    </>
  );
}
