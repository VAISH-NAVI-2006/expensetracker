import React from "react";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import "./Charts.css";

ChartJS.register(ArcElement, Tooltip, Legend);

function PieChart() {
  const data = {
    labels: [
      "Food",
      "Travel",
      "Shopping",
      "Bills",
      "Education",
    ],
    datasets: [
      {
        label: "Expenses",
        data: [5000, 3000, 4000, 2000, 1500],
        backgroundColor: [
          "#4F46E5",
          "#06B6D4",
          "#10B981",
          "#F59E0B",
          "#EF4444",
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="chart-container">
      <h2>Expense Distribution</h2>
      <Pie data={data} />
    </div>
  );
}

export default PieChart;