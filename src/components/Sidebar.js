import React from "react";
import "./Sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>Expense Tracker</h2>

      <ul>
        <li>Dashboard</li>
        <li>Income</li>
        <li>Expense</li>
        <li>Transactions</li>
        <li>Reports</li>
        <li>Profile</li>
      </ul>
    </div>
  );
}

export default Sidebar;