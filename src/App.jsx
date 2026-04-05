// src/App.jsx
import React, { useState, useEffect } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import Topbar from "./components/Topbar";
import OverviewTab from "./components/OverviewTab";
import TransactionsTab from "./components/TransactionsTab";
import InsightsTab from "./components/InsightsTab";
import ToastContainer from "./components/ToastContainer";
import "./index.css";

function Shell() {
  const { darkMode, toasts } = useApp();
  const [activeTab, setActiveTab] = useState("Overview");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const panels = {
    Overview:     <OverviewTab />,
    Transactions: <TransactionsTab />,
    Insights:     <InsightsTab />,
  };

  return (
    <div className="app-shell">
      <Topbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="main-content">
        <div style={{ animation: "fadeIn 0.2s ease" }}>
          {panels[activeTab]}
        </div>
      </main>
      <footer style={{
        textAlign: "center", padding: "1rem", fontSize: 11,
        color: "var(--ink3)", borderTop: "0.5px solid var(--border)",
      }}>
        FinFlow — Finance Dashboard &nbsp;·&nbsp; role: <strong>{useApp().role}</strong>
        &nbsp;·&nbsp; data persisted in localStorage
      </footer>
      <ToastContainer toasts={toasts} />
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0);   }
        }
      `}</style>
    </div>
  );
}

// Wrapper so Shell can call useApp() which needs AppProvider above it
function AppShell() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}

export default AppShell;
