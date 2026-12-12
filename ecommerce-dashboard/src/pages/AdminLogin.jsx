
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import "./AdminLogin.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await API.post("/auth/admin-login", formData);

      const { token, user } = response.data;

      if (!token || !user || user.role !== "admin") {
        setError("Invalid admin login response.");
        return;
      }

      localStorage.setItem("adminToken", token);
      localStorage.setItem("adminUser", JSON.stringify(user));

      navigate("/admin/dashboard", { replace: true });
    } catch (err) {
      console.error("Admin Login Error:", err);
      setError(
        err.response?.data?.message || "Admin login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <h1>ShopSphere</h1>
        <h2>Admin Login</h2>
        <p>Sign in to access the admin dashboard.</p>

        {error && <div className="admin-login-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter admin email"
            value={formData.email}
            onChange={handleChange}
            autoComplete="username"
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
            autoComplete="current-password"
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Signing In..." : "Login as Admin"}
          </button>
        </form>

        <button
          type="button"
          className="back-to-store"
          onClick={() => navigate("/")}
        >
          Back to Store
        </button>
      </div>
    </div>
  );
}

export default AdminLogin;
