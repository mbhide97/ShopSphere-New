
const express = require("express");
const router = express.Router();

const {
  addProduct,
  getProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
  addProductReview,
} = require("../controllers/productController");

const protect = require("../middleware/authMiddleware");
const adminOnly = protect.adminOnly;

// ==========================================
// PUBLIC PRODUCT ROUTES
// ==========================================

// Anyone can view products
router.get("/", getProducts);
router.get("/:id", getSingleProduct);

// ==========================================
// CUSTOMER REVIEW ROUTE
// ==========================================

// Logged-in customers can add reviews
router.post("/:id/reviews", protect, addProductReview);

// ==========================================
// ADMIN ONLY PRODUCT ROUTES
// ==========================================

router.post("/", protect, adminOnly, addProduct);

router.put("/:id", protect, adminOnly, updateProduct);

router.delete("/:id", protect, adminOnly, deleteProduct);

module.exports = router;
