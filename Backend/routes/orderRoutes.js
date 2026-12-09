
import express from "express";

import {
  placeOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
} from "../controllers/orderController.js";

import {
  protect,
  adminOnly,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Customer Routes
router.post("/", protect, placeOrder);
router.get("/my-orders", protect, getMyOrders);

// Admin Routes
router.get("/admin/all", protect, adminOnly, getAllOrders);
router.put(
  "/admin/:id/status",
  protect,
  adminOnly,
  updateOrderStatus
);

export default router;
