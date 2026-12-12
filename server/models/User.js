
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    // Google users do not need a local password
    password: {
      type: String,
      required: false,
      default: null,
    },

    // Google account ID
    googleId: {
      type: String,
      sparse: true,
      unique: true,
    },

    // Authentication method
    authProvider: {
      type: String,
      enum: ["local", "google", "both"],
      default: "local",
    },

    role: {
      type: String,
      enum: ["customer", "admin"],
      default: "customer",
    },

    // Password Reset OTP
    resetOtpHash: {
      type: String,
      select: false,
    },

    resetOtpExpiresAt: {
      type: Date,
      select: false,
    },

    // Password Reset Token
    resetTokenHash: {
      type: String,
      select: false,
    },

    resetTokenExpiresAt: {
      type: Date,
      select: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);
