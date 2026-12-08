
import express from "express";

import { placeOrder ,  getMyOrders } from "../controllers/orderController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Protected Order Routes
router.post("/", protect, placeOrder);

// Get Logged-in User Orders
router.get("/my-orders", protect, getMyOrders);

export default router;
