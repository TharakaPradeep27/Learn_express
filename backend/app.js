import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import { verifyToken, checkRole } from "./middleware/authMiddleware.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Server is working!");
});

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

// Protected route
app.get("/api/protected", verifyToken, (req, res) => {
  res.send(`Hello User ID: ${req.user.id}`);
});

// Admin only route
app.get("/api/admin", verifyToken, checkRole(["admin"]), (req, res) => {
  res.send("Welcome Admin");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});