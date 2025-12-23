import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

import kundliRoutes from "./routes/kundliRoutes.js";
app.use("/api/kundli", kundliRoutes);


// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI, {
    dbName: "psychictalk",
  })
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.log("❌ MongoDB Error:", err));

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
