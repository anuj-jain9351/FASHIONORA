
import express from "express";

import {
  getAllUsers,
  getUserById,
  getDashboardStats,
} from "../controllers/adminController.js";

import {
  protect,
  adminOnly,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// All routes require Admin access
router.use(protect, adminOnly);

// Dashboard
router.get("/dashboard", getDashboardStats);

// Users Management
router.get("/users", getAllUsers);
router.get("/users/:id", getUserById);

export default router;
