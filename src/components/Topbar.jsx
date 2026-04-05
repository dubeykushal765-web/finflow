// src/components/Topbar.jsx
import React, { useState } from "react";
import { useApp } from "../context/AppContext";

export default function Topbar({ activeTab, setActiveTab }) {
  const { role, setRole, darkMode, setDarkMode, resetData, exportCSV } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);

  const tabs = ["Overview", "Transactions", "Insights"];

  return (
    <header style={{
      background: "var(--surface)",
      borderBottom: "0.5px solid var(--border)",
      position: "sticky",
      top: 0,
      zIndex: 100,
    }}>
      <div style={{
        maxWidth: 1200, margin: "0 auto", padding: "0 1.25rem",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        gap: 12, minHeight: 56,
      }}>
        {/* Logo */}
        <span style={{
          fontFamily: "var(--serif)", fontSize: 20, fontWeight: 600,
          color: "var(--accent)", letterSpacing: "-0.5px", flexShrink: 0,
        }}>
          FinFlow
        </span>

        {/* Tabs — hidden on mobile, shown via hamburger */}
        <nav style={{ display: "flex", gap: 0, flex: 1, justifyContent: "center" }}
          className="desktop-tabs">
          {tabs.map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              fontFamily: "var(--mono)", fontSize: 12, fontWeight: 500,
              padding: "18px 16px", background: "none", border: "none",
              borderBottom: activeTab === tab ? "2px solid var(--accent)" : "2px solid transparent",
              color: activeTab === tab ? "var(--accent)" : "var(--ink2)",
              cursor: "pointer", transition: "color 0.15s", whiteSpace: "nowrap",
            }}>
              {tab.toLowerCase()}
            </button>
          ))}
        </nav>

        {/* Right controls */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
          <span className={`badge ${role === "admin" ? "badge-purple" : "badge-blue"}`}
            style={{ fontSize: 11 }}>
            {role}
          </span>

          <select className="form-control" style={{ width: "auto", padding: "5px 8px" }}
            value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="admin">Admin</option>
            <option value="viewer">Viewer</option>
          </select>

          <button className="btn btn-ghost" onClick={() => setDarkMode((d) => !d)}
            title={darkMode ? "Light mode" : "Dark mode"}
            style={{ padding: "5px 9px", fontSize: 14 }}>
            {darkMode ? "☀" : "☾"}
          </button>

          {/* Overflow menu */}
          <div style={{ position: "relative" }}>
            <button className="btn btn-ghost" onClick={() => setMenuOpen((o) => !o)}
              style={{ padding: "5px 9px", fontSize: 16 }}>
              ⋮
            </button>
            {menuOpen && (
              <div style={{
                position: "absolute", right: 0, top: "calc(100% + 4px)",
                background: "var(--surface)", border: "0.5px solid var(--border)",
                borderRadius: 8, padding: "6px 0", minWidth: 160, zIndex: 200,
                boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
              }}
                onMouseLeave={() => setMenuOpen(false)}>
                {[
                  { label: "export CSV", action: () => { exportCSV(); setMenuOpen(false); } },
                  { label: "reset data", action: () => { resetData(); setMenuOpen(false); }, danger: true },
                ].map(({ label, action, danger }) => (
                  <button key={label} onClick={action} style={{
                    display: "block", width: "100%", textAlign: "left",
                    fontFamily: "var(--mono)", fontSize: 12,
                    padding: "8px 16px", border: "none", background: "none",
                    color: danger ? "var(--red)" : "var(--ink)", cursor: "pointer",
                  }}
                    onMouseEnter={(e) => e.currentTarget.style.background = "var(--surface2)"}
                    onMouseLeave={(e) => e.currentTarget.style.background = "none"}>
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile tab bar */}
      <div className="mobile-tabs" style={{
        display: "none", borderTop: "0.5px solid var(--border)",
        overflowX: "auto",
      }}>
        {tabs.map((tab) => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{
            fontFamily: "var(--mono)", fontSize: 12, fontWeight: 500,
            padding: "12px 20px", background: "none", border: "none",
            borderBottom: activeTab === tab ? "2px solid var(--accent)" : "2px solid transparent",
            color: activeTab === tab ? "var(--accent)" : "var(--ink2)",
            cursor: "pointer", whiteSpace: "nowrap",
          }}>
            {tab.toLowerCase()}
          </button>
        ))}
      </div>

      <style>{`
        @media (max-width: 600px) {
          .desktop-tabs { display: none !important; }
          .mobile-tabs  { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
