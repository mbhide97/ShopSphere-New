
import React from "react";
import { Navigate, Outlet } from "react-router-dom";

function AdminProtectedRoute() {
  const token = localStorage.getItem("adminToken");
  const adminUser = localStorage.getItem("adminUser");

  let isAdmin = false;

  try {
    const user = JSON.parse(adminUser || "null");
    isAdmin = Boolean(token && user && user.role === "admin");
  } catch (error) {
    isAdmin = false;
  }

  if (!isAdmin) {
    return <Navigate to="/admin-login" replace />;
  }

  return <Outlet />;
}

export default AdminProtectedRoute;
