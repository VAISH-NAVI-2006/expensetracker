import React from "react";
import PieChart from "../components/PieChart";
import BarChart from "../components/BarChart";
import "./Reports.css";

function Reports() {
  return (
    <div className="reports">

      <h1>Reports</h1>

      <div className="summary">
        <div>Total Income : ₹50,000</div>
        <div>Total Expense : ₹20,000</div>
        <div>Savings : ₹30,000</div>
      </div>

      <PieChart />
      <BarChart />

    </div>
  );
}

export default Reports;