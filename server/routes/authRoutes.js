 
const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  googleLogin,
  adminLogin,
  forgotPassword,
  verifyOTP,
  resetPassword,
  getProfile,
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");

// Customer Registration
router.post("/register", registerUser);

// Customer Email/Password Login
router.post("/login", loginUser);

// Customer Google Login
router.post("/google", googleLogin);

// Admin Login
router.post("/admin-login", adminLogin);

// Forgot Password - Send OTP
router.post("/forgot-password", forgotPassword);

// Verify OTP
router.post("/verify-otp", verifyOTP);

// Reset Password
router.post("/reset-password", resetPassword);

// Logged-in User Profile
router.get("/profile", protect, getProfile);

module.exports = router;
