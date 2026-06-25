import mongoose from "mongoose";

const incomeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    title: String,

    amount: Number,

    category: String,

    date: Date,
  },
  { timestamps: true }
);

export default mongoose.model("Income", incomeSchema);