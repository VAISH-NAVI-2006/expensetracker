import React from "react";
import TransactionCard from "../components/TransactionCard";
import "./Transactions.css";

function Transactions() {
  return (
    <div className="transactions">

      <h2>Transactions</h2>

      <TransactionCard
        title="Food"
        amount="250"
        category="Food"
        date="25/06/2026"
      />

      <TransactionCard
        title="Travel"
        amount="500"
        category="Travel"
        date="24/06/2026"
      />

    </div>
  );
}

export default Transactions;