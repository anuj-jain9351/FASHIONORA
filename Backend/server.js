
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Auth Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);

// Test API
app.get("/", (req, res) => {
  res.send("FASHIONORA Backend API is running!");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();


// "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZiMTZlYjA5NzI1YjBkMGQyZjc3N2NjMiIsImlhdCI6MTc5NjY2NDA3MywiZXhwIjoxNzk3MjY4ODczfQ.Z5duCQei4Cx2JlJCLgDftnQ9mwIoyq4atnQIiQMusSk"