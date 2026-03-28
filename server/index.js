import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.js";
import connectDB from "./db/db.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

app.listen(5000, () => {
  connectDB();
  console.log("Server is running on port 5000");
});
