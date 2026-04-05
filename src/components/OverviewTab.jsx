// src/components/OverviewTab.jsx
import React from "react";
import SummaryCards from "./SummaryCards";
import ChartPanel from "./ChartPanel";

export default function OverviewTab() {
  return (
    <div>
      <SummaryCards />
      <ChartPanel />
    </div>
  );
}
