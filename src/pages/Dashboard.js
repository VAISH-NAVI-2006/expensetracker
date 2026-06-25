import React from "react";
import Navbar from "../components/Navbar";
import PieChart from "../components/PieChart";
import BarChart from "../components/BarChart";
import "./Dashboard.css";

function Dashboard() {
  return (
    <>
      <Navbar />

      <div className="dashboard">
        <div className="cards">
          <div className="card">
            <h3>Total Income</h3>
            <p>₹50,000</p>
          </div>

          <div className="card">
            <h3>Total Expense</h3>
            <p>₹20,000</p>
          </div>

          <div className="card">
            <h3>Balance</h3>
            <p>₹30,000</p>
          </div>
        </div>

        <PieChart />
        <BarChart />
      </div>
    </>
  );
}

export default Dashboard;