import express from "express";
import {
  addIncome,
  getIncome,
  updateIncome,
  deleteIncome,
} from "../controllers/incomeController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Add Income
router.post("/add", protect, addIncome);

// Get All Incomes
router.get("/", protect, getIncome);

// Update Income
router.put("/:id", protect, updateIncome);

// Delete Income
router.delete("/:id", protect, deleteIncome);

export default router;