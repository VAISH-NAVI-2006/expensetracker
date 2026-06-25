import mongoose from "mongoose";

const connectDB = async () => {
  console.log("connectDB function called");

  try {
    const conn = await mongoose.connect(
      "mongodb://localhost:27017/ExpenseTracker"
    );

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.log("MongoDB Error:", error.message);
  }
};

export default connectDB;