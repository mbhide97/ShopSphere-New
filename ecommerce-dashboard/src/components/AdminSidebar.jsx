
// import React from "react";
// import { NavLink, useNavigate } from "react-router-dom";
// import "./AdminSidebar.css";

// function AdminSidebar() {
//   const navigate = useNavigate();

//   const LogoutHandler = () => {
//     localStorage.removeItem("adminToken");
//     localStorage.removeItem("adminUser");
//     navigate("/admin-login", { replace: true });
//   };

//   return (
//     <div className="admin-sidebar">
//       <div className="sidebar-brand">
//         <h1>ShopSphere</h1>
//         <h2>Admin Panel</h2>
//       </div>

//       <nav className="sidebar-links">
//         <NavLink to="/admin/dashboard">Dashboard</NavLink>
//         <NavLink to="/admin/products">Manage Products</NavLink>
//         <NavLink to="/admin/orders">Manage Orders</NavLink>
//         <NavLink to="/admin/users">Manage Users</NavLink>
//       </nav>

//       <button className="sidebar-logout" onClick={LogoutHandler}>
//         Logout
//       </button>
//     </div>
//   );
// }

// export default AdminSidebar;



import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import {
  FaChartPie,
  FaBoxOpen,
  FaShoppingBag,
  FaUsers,
  FaSignOutAlt,
  FaSun,
  FaMoon,
} from "react-icons/fa";

import "./AdminSidebar.css";

function AdminSidebar() {
  const navigate = useNavigate();

  const [theme, setTheme] = useState(
    () => localStorage.getItem("adminTheme") || "dark"
  );

  // Apply selected theme
  useEffect(() => {
    document.documentElement.setAttribute("data-admin-theme", theme);
    localStorage.setItem("adminTheme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) =>
      current === "dark" ? "light" : "dark"
    );
  };

  // Admin logout
  const LogoutHandler = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");

    navigate("/admin-login", { replace: true });
  };

  const links = [
    {
      to: "/admin/dashboard",
      label: "Dashboard",
      icon: FaChartPie,
    },
    {
      to: "/admin/products",
      label: "Products",
      icon: FaBoxOpen,
    },
    {
      to: "/admin/orders",
      label: "Orders",
      icon: FaShoppingBag,
    },
    {
      to: "/admin/users",
      label: "Users",
      icon: FaUsers,
    },
  ];

  return (
    <aside className="admin-sidebar">

      {/* BRAND */}
      <div className="sidebar-brand">
        <div className="sidebar-logo">
          <FaShoppingBag />
        </div>

        <div className="sidebar-brand-text">
          <h1>ShopSphere</h1>
          <h2>ADMIN CONSOLE</h2>
        </div>
      </div>

      {/* NAVIGATION LABEL */}
      <div className="sidebar-section-label">
        WORKSPACE
      </div>

      {/* NAVIGATION LINKS */}
      <nav className="sidebar-links">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/admin/dashboard"}
            className={({ isActive }) =>
              isActive ? "active" : ""
            }
          >
            <Icon className="sidebar-icon" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* BOTTOM SECTION */}
      <div className="sidebar-bottom">

        <button
          className="theme-toggle"
          onClick={toggleTheme}
          type="button"
          aria-label={`Switch to ${
            theme === "dark" ? "light" : "dark"
          } mode`}
        >
          {theme === "dark" ? <FaSun /> : <FaMoon />}

          <span>
            {theme === "dark" ? "Light Mode" : "Dark Mode"}
          </span>
        </button>

        <button
          className="sidebar-logout"
          onClick={LogoutHandler}
          type="button"
        >
          <FaSignOutAlt />
          <span>Logout</span>
        </button>

        <div className="sidebar-version">
          ShopSphere Admin <span>•</span> v1.0
        </div>

      </div>
    </aside>
  );
}

export default AdminSidebar;
