import React from "react";
import "./TransactionCard.css";

function TransactionCard({ title, amount, category, date }) {
  return (
    <div className="transaction-card">
      <div>
        <h3>{title}</h3>
        <p>{category}</p>
      </div>

      <div>
        <h2>₹{amount}</h2>
        <small>{date}</small>
      </div>
    </div>
  );
}

export default TransactionCard;