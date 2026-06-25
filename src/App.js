import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AddIncome from "./pages/AddIncome";
import AddExpense from "./pages/AddExpense";
import Transactions from "./pages/Transactions";
import Reports from "./pages/Reports";
import Profile from "./pages/Profile";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <>
              <Navbar />
              <Dashboard />
            </>
          }
        />

        <Route
          path="/income"
          element={
            <>
              <Navbar />
              <AddIncome />
            </>
          }
        />

        <Route
          path="/expense"
          element={
            <>
              <Navbar />
              <AddExpense />
            </>
          }
        />

        <Route
          path="/transactions"
          element={
            <>
              <Navbar />
              <Transactions />
            </>
          }
        />

        <Route
          path="/reports"
          element={
            <>
              <Navbar />
              <Reports />
            </>
          }
        />

        <Route
          path="/profile"
          element={
            <>
              <Navbar />
              <Profile />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;