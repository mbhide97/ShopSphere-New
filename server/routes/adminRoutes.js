
const express = require("express");
const router = express.Router();

const {
  dashboardStatus,
  getAllOrders,
  updateAdminOrderStatus,
  deleteAdminOrder,
  getAllUsers,
  deleteUser,
} = require("../controllers/adminController");

const protect = require("../middleware/authMiddleware");
const adminOnly = protect.adminOnly;

// All Admin Routes Require Authentication + Admin Role
router.use(protect, adminOnly);

// Dashboard
router.get("/dashboard/status", dashboardStatus);

// Orders
router.get("/orders", getAllOrders);
router.patch("/orders/:id/status", updateAdminOrderStatus);
router.delete("/orders/:id", deleteAdminOrder);

// Users
router.get("/users", getAllUsers);
router.delete("/users/:id", deleteUser);

module.exports = router;
