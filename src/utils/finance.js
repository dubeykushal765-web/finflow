// src/utils/finance.js

/** Format a number as Indian-locale rupee string, e.g. ₹1,23,456 */
export function fmtINR(amount) {
  return "₹" + Math.abs(Math.round(amount)).toLocaleString("en-IN");
}

/** Derive high-level summary figures from a transaction list. */
export function calcSummary(transactions, monthPrefix) {
  const monthTx = transactions.filter((t) => t.date.startsWith(monthPrefix));
  const income  = monthTx.filter((t) => t.type === "income") .reduce((s, t) => s + t.amount, 0);
  const expense = monthTx.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const balance = transactions.reduce(
    (s, t) => (t.type === "income" ? s + t.amount : s - t.amount), 0
  );
  return { balance, income, expense, savings: income - expense };
}

/** Return totals per category for expense transactions. */
export function expenseByCategory(transactions) {
  return transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});
}

/** Return { income, expense, net } for a given month prefix (e.g. "2026-03"). */
export function monthTotals(transactions, prefix) {
  const tx = transactions.filter((t) => t.date.startsWith(prefix));
  const income  = tx.filter((t) => t.type === "income") .reduce((s, t) => s + t.amount, 0);
  const expense = tx.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  return { income, expense, net: income - expense };
}

/** Unique sorted month prefixes present in the dataset, newest first. */
export function uniqueMonths(transactions) {
  return [...new Set(transactions.map((t) => t.date.slice(0, 7)))].sort().reverse();
}

/** Human-readable label for a month prefix, e.g. "2026-03" → "Mar 2026" */
export function monthLabel(prefix) {
  const [year, month] = prefix.split("-");
  const names = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return `${names[+month - 1]} ${year}`;
}
