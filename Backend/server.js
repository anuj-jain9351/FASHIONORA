
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Auth Routes
app.use("/api/auth", authRoutes);
// Product Routes
app.use("/api/products", productRoutes);
// Cart Routes
app.use("/api/cart", cartRoutes);
//  Order Routes
app.use("/api/orders", orderRoutes);

app.use("/api/admin", adminRoutes);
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

// admin token
// "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZiMTZlOWY2MDdkOTlhZjBkNWFjYTkzZCIsImlhdCI6MTc5NjcxOTA0NSwiZXhwIjoxNzk3MzIzODQ1fQ.8aT4nUfEAU4mglyVgZs_Z7IHN4NopUyAg5beXOpjsZc"


// user token
// "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZiMTZlYjA5NzI1YjBkMGQyZjc3N2NjMiIsImlhdCI6MTc5NjcyMTM1NywiZXhwIjoxNzk3MzI2MTU3fQ.qe641XTLHo7TtFxJ-KLq2FvdzgqMRnDmRSGj0qb7F6s"