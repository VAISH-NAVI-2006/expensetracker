import React, { useState } from "react";
import "./Form.css";

function IncomeForm() {
  const [income, setIncome] = useState({
    title: "",
    amount: "",
    category: "",
    date: ""
  });

  const handleChange = (e) => {
    setIncome({
      ...income,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(income);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Add Income</h2>

      <input
        type="text"
        name="title"
        placeholder="Income Title"
        onChange={handleChange}
      />

      <input
        type="number"
        name="amount"
        placeholder="Amount"
        onChange={handleChange}
      />

      <input
        type="date"
        name="date"
        onChange={handleChange}
      />

      <select name="category" onChange={handleChange}>
        <option>Select Category</option>
        <option>Salary</option>
        <option>Business</option>
        <option>Freelancing</option>
      </select>

      <button type="submit">Add Income</button>
    </form>
  );
}

export default IncomeForm;