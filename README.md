# FinFlow — Finance Dashboard

A clean, interactive finance dashboard built with React for the **Zorvyn FinTech Frontend Developer Intern** assignment.

---

## Quick Start

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000). Production build: `npm run build`.

> **Troubleshooting on Windows:** If you see `Cannot find module 'ajv/dist/compile/codegen'`, run `npm install --save-dev ajv@8 ajv-keywords@5` then `npm start` again.

---

## Project Structure

```
src/
├── App.jsx                        # Root — mounts provider, tab routing, toast + animations
├── index.css                      # Design tokens (CSS variables), global reset, responsive rules
├── context/
│   └── AppContext.js              # ALL global state — single source of truth
├── hooks/
│   ├── useLocalStorage.js         # Persistent useState wrapper
│   └── useToast.js                # Lightweight toast notification system
├── data/
│   └── seedData.js                # 25 seed transactions + category colour map
├── utils/
│   └── finance.js                 # Pure functions: formatting, aggregation, month helpers
└── components/
    ├── Topbar.jsx                 # Sticky nav, role switcher, dark mode, overflow menu
    ├── OverviewTab.jsx            # Composes SummaryCards + ChartPanel
    ├── SummaryCards.jsx           # 4 dynamic KPI metric cards
    ├── ChartPanel.jsx             # Line, Doughnut, and Bar charts (Chart.js)
    ├── TransactionsTab.jsx        # Filterable/sortable/searchable table + CRUD
    ├── TransactionModal.jsx       # Add/edit form — keyboard accessible (Esc/Enter)
    ├── ConfirmDialog.jsx          # Delete confirmation modal
    ├── InsightsTab.jsx            # Spending analysis, MoM comparison, category breakdown
    └── ToastContainer.jsx         # Fixed-position toast notifications
```

---

## Architecture & State Management

### React Context — single source of truth

All state lives in `AppContext` (`src/context/AppContext.js`). No prop-drilling deeper than one level. No external state library needed at this scale — Context + hooks is the right tool.

| Slice | Persisted | Description |
|---|---|---|
| `transactions` | ✅ localStorage | Full transaction list |
| `role` | ✅ localStorage | `"admin"` or `"viewer"` |
| `darkMode` | ✅ localStorage | Theme preference |
| `filters` | ❌ ephemeral | Search/filter values — intentionally reset on refresh |
| `sort` | ❌ ephemeral | Active sort field + direction |

### `useLocalStorage` hook

Drop-in `useState` replacement. Reads from localStorage on mount (falls back to `initialValue`), writes on every change via `useEffect`. Fails silently on quota errors or private-browsing restrictions.

**Keys stored:** `finflow_transactions`, `finflow_role`, `finflow_dark`.

### Safe ID generation

Instead of a fragile global counter, new transaction IDs are derived as `Math.max(...ids) + 1` at insertion time — safe across page reloads and concurrent tabs.

---

## Features

### Overview tab
- 4 KPI cards — balance (all-time), income, expenses, net savings — **dynamically calculated from the latest month in data** (not hardcoded to March)
- Hover lift micro-interaction on cards
- 6-month balance trend line chart
- Spending by category doughnut with custom HTML legend + percentages
- Monthly income vs expenses grouped bar chart

### Transactions tab
- Real-time search across description and category
- Filter by type, category, and month
- **"Clear filters ×"** button appears when filters are active
- Click any column header to sort; click again to reverse
- Running totals (income / expenses) shown for the current filtered view
- **Add transaction** (Admin): modal form, auto-focused, submit on Enter, close on Escape
- **Edit transaction** (Admin): pre-filled modal with same keyboard shortcuts
- **Delete transaction** (Admin): confirmation dialog before deletion — no accidental deletes
- **Export CSV** — exports the current filtered view (not just all data)
- Two empty states: "no transactions at all" (with CTA) vs "no results for filters" (with clear button)

### Insights tab
- Dynamically uses the **3 most recent months** in the dataset — no hardcoded month names
- Top spending category, savings rate (with 20% benchmark), MoM expense change, largest transaction
- Horizontal bar breakdown of all spending categories with animated fill
- Net savings bar chart coloured green (positive) / red (negative)
- Monthly comparison table with savings rate badges
- Full empty state when no data exists

### UI / UX
- **Sticky topbar** — always visible while scrolling
- **Dark mode** — full CSS-variable theming, toggled via ☾ button, persisted across sessions
- **Toast notifications** — feedback after every action (add, edit, delete, export, reset)
- **Keyboard accessibility** — Escape closes modals, Enter submits forms, focus-visible outlines
- **Overflow menu (⋮)** — export CSV and reset data tucked away cleanly
- **Mobile tab bar** — tabs move to a scrollable bottom strip on small screens
- **Print stylesheet** — hides UI chrome, renders clean data on paper

### Role-based UI

| Feature | Admin | Viewer |
|---|---|---|
| View all data | ✅ | ✅ |
| Add transaction | ✅ | — |
| Edit transaction | ✅ | — |
| Delete transaction | ✅ | — |
| Export CSV | ✅ | ✅ |

Switch role via the dropdown in the topbar. Persisted across refreshes.

### Optional enhancements implemented

| Enhancement | Status |
|---|---|
| Dark mode | ✅ |
| localStorage persistence | ✅ |
| CSV export | ✅ |
| Animations & transitions | ✅ (tab fade, card hover, bar fill, toast slide) |

---

## Design Decisions

**DM Mono + Fraunces** — monospace body for a data-focused feel; variable-weight serif for headings and numbers to add warmth and distinctiveness.

**CSS custom properties** for all colours — single source of truth, instant dark mode with zero JS colour logic in components.

**No external state library** — Context + `useLocalStorage` covers this scale cleanly. Adding Redux would be over-engineering.

**Pure utility functions** (`src/utils/finance.js`) — all financial calculations are stateless, importable, and independently testable.

**Dynamic month detection** — insights and summary cards derive "current month" from the actual data, so the UI stays correct as you add transactions in any time period.

---

## Evaluation Criteria Checklist

| Criterion | What was done |
|---|---|
| **Design & Creativity** | Custom typography (DM Mono + Fraunces), cohesive purple-accent palette, dark mode, micro-interactions (hover lift, animated bars, toast slides) |
| **Responsiveness** | CSS Grid `auto-fit/minmax`, 2-column KPI cards on mobile, sticky topbar, mobile tab strip, print stylesheet |
| **Functionality** | All CRUD operations, RBAC, search + 3 filter dimensions, sort, CSV export, confirm-before-delete |
| **UX** | Toast feedback, keyboard shortcuts, clear filters CTA, informative empty states, sticky navigation |
| **Technical Quality** | Single-responsibility components, pure utility functions, safe ID generation, no prop-drilling |
| **State Management** | React Context, `useLocalStorage` hook, ephemeral vs persisted state intentionally separated |
| **Documentation** | This README — setup, architecture, feature list, design decisions, evaluation checklist |
| **Attention to Detail** | Empty states for every data-absent scenario, delete confirmation, dynamic month labels, filtered view totals, Escape/Enter keyboard support |

---

## Dependencies

| Package | Purpose |
|---|---|
| `react` + `react-dom` | UI framework |
| `chart.js` | Charting engine |
| `react-chartjs-2` | React wrapper for Chart.js |
| `date-fns` | Date utilities (available for extension) |

No CSS framework — all styles hand-written with CSS custom properties.

---

*Built by Kushal Dubey for the Zorvyn FinTech Frontend Developer Internship assignment.*
