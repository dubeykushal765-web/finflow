// src/context/AppContext.js
import React, { createContext, useContext, useState, useCallback } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useToast } from "../hooks/useToast";
import { SEED_TRANSACTIONS } from "../data/seedData";

const AppContext = createContext(null);

function nextId(transactions) {
  return transactions.length === 0
    ? 1
    : Math.max(...transactions.map((t) => t.id)) + 1;
}

export function AppProvider({ children }) {
  const [transactions, setTransactions] = useLocalStorage("finflow_transactions", SEED_TRANSACTIONS);
  const [role, setRole]         = useLocalStorage("finflow_role",  "admin");
  const [darkMode, setDarkMode] = useLocalStorage("finflow_dark",  false);

  const [filters, setFilters] = useState({ search: "", type: "", category: "", month: "" });
  const [sort, setSort] = useState({ field: "date", dir: -1 });

  const { toasts, showToast } = useToast();

  const addTransaction = useCallback((tx) => {
    setTransactions((prev) => [{ ...tx, id: nextId(prev) }, ...prev]);
    showToast("transaction added");
  }, [setTransactions, showToast]);

  const deleteTransaction = useCallback((id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
    showToast("transaction deleted", "warning");
  }, [setTransactions, showToast]);

  const editTransaction = useCallback((updated) => {
    setTransactions((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    showToast("transaction updated");
  }, [setTransactions, showToast]);

  const resetData = useCallback(() => {
    setTransactions(SEED_TRANSACTIONS);
    showToast("data reset to defaults", "warning");
  }, [setTransactions, showToast]);

  const clearFilters = useCallback(() => {
    setFilters({ search: "", type: "", category: "", month: "" });
  }, []);

  const hasActiveFilters = Object.values(filters).some(Boolean);

  const toggleSort = useCallback((field) => {
    setSort((prev) => ({
      field,
      dir: prev.field === field ? prev.dir * -1 : (field === "date" || field === "amount" ? -1 : 1),
    }));
  }, []);

  const exportCSV = useCallback((rows = transactions) => {
    const header = "id,date,description,category,type,amount";
    const lines  = rows.map((t) => `${t.id},${t.date},"${t.desc}",${t.category},${t.type},${t.amount}`);
    const csv    = [header, ...lines].join("\n");
    const blob   = new Blob([csv], { type: "text/csv" });
    const url    = URL.createObjectURL(blob);
    const a      = document.createElement("a");
    a.href = url; a.download = "finflow-transactions.csv"; a.click();
    URL.revokeObjectURL(url);
    showToast(`exported ${rows.length} transactions`);
  }, [transactions, showToast]);

  const value = {
    transactions, role, setRole, darkMode, setDarkMode,
    filters, setFilters, clearFilters, hasActiveFilters,
    sort, toggleSort,
    addTransaction, deleteTransaction, editTransaction, resetData,
    exportCSV, toasts, showToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
