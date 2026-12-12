
import React, { useEffect, useMemo, useState, useCallback } from "react";
import adminAPI from "../api/adminApi";
import AdminSidebar from "../components/AdminSidebar";

import {
  FaUsers,
  FaBoxOpen,
  FaShoppingCart,
  FaRupeeSign,
  FaChartLine,
  FaClock,
  FaCalendarAlt,
  FaSyncAlt,
  FaExclamationCircle,
} from "react-icons/fa";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import "./AdminDashboard.css";

const STATUS_COLORS = {
  Delivered: "#10B981",
  Pending: "#F59E0B",
  Processing: "#8B5CF6",
  Shipped: "#06B6D4",
  Cancelled: "#EF4444",
};

const EMPTY_STATUS = {
  totalUsers: 0,
  totalProducts: 0,
  totalOrders: 0,
  totalRevenue: 0,
};

const formatCurrency = (amount) =>
  `₹${Number(amount || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;

const formatDate = (date) => {
  if (!date) return "N/A";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "N/A";

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

function buildMonthlyAnalytics(orders) {
  const months = [];

  for (let i = 5; i >= 0; i--) {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - i);

    months.push({
      year: date.getFullYear(),
      month: date.getMonth(),
      name: date.toLocaleDateString("en-IN", {
        month: "short",
      }),
      revenue: 0,
      orders: 0,
    });
  }

  orders.forEach((order) => {
    if (!order.createdAt) return;

    const orderDate = new Date(order.createdAt);

    if (Number.isNaN(orderDate.getTime())) return;

    const monthData = months.find(
      (item) =>
        item.year === orderDate.getFullYear() &&
        item.month === orderDate.getMonth()
    );

    if (!monthData) return;

    monthData.orders += 1;

    if (order.paymentStatus === "Paid") {
      monthData.revenue += Number(order.totalAmount || 0);
    }
  });

  return months;
}

function AdminDashboard() {
  const [status, setStatus] = useState(EMPTY_STATUS);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [statusResponse, ordersResponse] = await Promise.all([
        adminAPI.get("/admin/dashboard/status"),
        adminAPI.get("/admin/orders"),
      ]);

      const receivedStatus =
        statusResponse.data?.status || EMPTY_STATUS;

      const receivedOrders =
        ordersResponse.data?.orders || [];

      setStatus({
        totalUsers: Number(receivedStatus.totalUsers || 0),
        totalProducts: Number(receivedStatus.totalProducts || 0),
        totalOrders: Number(receivedStatus.totalOrders || 0),
        totalRevenue: Number(receivedStatus.totalRevenue || 0),
      });

      setOrders(
        Array.isArray(receivedOrders) ? receivedOrders : []
      );
    } catch (err) {
      console.error("Dashboard Error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load dashboard content. Please check your connection."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  const monthlyData = useMemo(
    () => buildMonthlyAnalytics(orders),
    [orders]
  );

  const orderStatusData = useMemo(() => {
    const counts = {};

    orders.forEach((order) => {
      const orderStatus = order.orderStatus || "Pending";
      counts[orderStatus] = (counts[orderStatus] || 0) + 1;
    });

    return Object.entries(counts).map(([name, value]) => ({
      name,
      value,
    }));
  }, [orders]);

  const recentOrders = useMemo(
    () =>
      [...orders]
        .sort(
          (a, b) =>
            new Date(b.createdAt || 0) -
            new Date(a.createdAt || 0)
        )
        .slice(0, 5),
    [orders]
  );

  const cards = [
    {
      title: "Total Users",
      value: status.totalUsers.toLocaleString("en-IN"),
      icon: <FaUsers />,
      className: "users",
      subtitle: "Registered customers",
    },
    {
      title: "Total Products",
      value: status.totalProducts.toLocaleString("en-IN"),
      icon: <FaBoxOpen />,
      className: "products",
      subtitle: "Products in store",
    },
    {
      title: "Total Orders",
      value: status.totalOrders.toLocaleString("en-IN"),
      icon: <FaShoppingCart />,
      className: "orders",
      subtitle: "Orders received",
    },
    {
      title: "Total Revenue",
      value: formatCurrency(status.totalRevenue),
      icon: <FaRupeeSign />,
      className: "revenue",
      subtitle: "From paid orders",
    },
  ];

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  if (loading) {
    return (
      <div className="admin-layout">
        <AdminSidebar />
        <main className="admin-dashboard">
          <div className="dashboard-loading">
            <div className="loading-spinner" />
            <h2>Preparing your dashboard...</h2>
            <p>Loading your business analytics</p>
          </div>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-layout">
        <AdminSidebar />
        <main className="admin-dashboard">
          <div className="dashboard-error">
            <FaExclamationCircle size={35} />
            <h2>Unable to load dashboard</h2>
            <p>{error}</p>
            <button onClick={fetchDashboard} type="button">
              <FaSyncAlt /> Try Again
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      <AdminSidebar />

      <main className="admin-dashboard">
        <header className="dashboard-header">
          <div>
            <div className="dashboard-eyebrow">
              <FaChartLine />
              BUSINESS OVERVIEW
            </div>

            <h1>Dashboard Overview</h1>

            <p>
              Welcome back! Here's what's happening with your store.
            </p>
          </div>

          <div className="dashboard-date">
            <FaCalendarAlt />
            {today}

            <button
              type="button"
              className="dashboard-refresh"
              onClick={fetchDashboard}
              title="Refresh dashboard"
            >
              <FaSyncAlt />
            </button>
          </div>
        </header>

        <section className="dashboard-cards">
          {cards.map((card) => (
            <article
              className={`dashboard-card ${card.className}`}
              key={card.title}
            >
              <div className="card-top">
                <span>{card.title}</span>
                <div className="card-icon">{card.icon}</div>
              </div>

              <h2>{card.value}</h2>
              <p>{card.subtitle}</p>
            </article>
          ))}
        </section>

        <section className="analytics-grid">
          <article className="analytics-panel revenue-panel">
            <div className="panel-header">
              <div>
                <h2>Revenue Analytics</h2>
                <p>Monthly paid revenue · Last 6 months</p>
              </div>

              <span className="panel-icon">
                <FaChartLine />
              </span>
            </div>

            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={monthlyData}
                  margin={{
                    top: 10,
                    right: 15,
                    left: 5,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="var(--chart-grid)"
                  />

                  <XAxis
                    dataKey="name"
                    stroke="var(--chart-muted)"
                    tickLine={false}
                    axisLine={false}
                  />

                  <YAxis
                    stroke="var(--chart-muted)"
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) =>
                      `₹${value >= 1000
                        ? `${Math.round(value / 1000)}k`
                        : value}`
                    }
                  />

                  <Tooltip
                    formatter={(value) => [
                      formatCurrency(value),
                      "Revenue",
                    ]}
                    contentStyle={{
                      background: "var(--chart-tooltip-bg)",
                      border: "1px solid var(--admin-border)",
                      borderRadius: "12px",
                      color: "var(--admin-text)",
                    }}
                  />

                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#8B5CF6"
                    strokeWidth={3}
                    dot={{
                      r: 4,
                      fill: "#22D3EE",
                      strokeWidth: 0,
                    }}
                    activeDot={{
                      r: 7,
                      fill: "#8B5CF6",
                      stroke: "#FFFFFF",
                      strokeWidth: 2,
                    }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </article>

          <article className="analytics-panel orders-panel">
            <div className="panel-header">
              <div>
                <h2>Order Status</h2>
                <p>Current order distribution</p>
              </div>

              <span className="panel-icon">
                <FaShoppingCart />
              </span>
            </div>

            {orderStatusData.length > 0 ? (
              <>
                <div className="chart-container donut-container">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={orderStatusData}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={62}
                        outerRadius={88}
                        paddingAngle={4}
                        stroke="none"
                      >
                        {orderStatusData.map((entry) => (
                          <Cell
                            key={entry.name}
                            fill={
                              STATUS_COLORS[entry.name] || "#94A3B8"
                            }
                          />
                        ))}
                      </Pie>

                      <Tooltip
                        contentStyle={{
                          background: "var(--chart-tooltip-bg)",
                          border: "1px solid var(--admin-border)",
                          borderRadius: "12px",
                          color: "var(--admin-text)",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="status-legend">
                  {orderStatusData.map((item) => (
                    <div className="legend-item" key={item.name}>
                      <span
                        className="legend-dot"
                        style={{
                          background:
                            STATUS_COLORS[item.name] || "#94A3B8",
                        }}
                      />

                      <span>{item.name}</span>
                      <strong>{item.value}</strong>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="chart-empty">
                No order data available yet.
              </div>
            )}
          </article>
        </section>

        <section className="analytics-panel monthly-panel">
          <div className="panel-header">
            <div>
              <h2>Monthly Orders</h2>
              <p>Orders received over the last 6 months</p>
            </div>

            <span className="panel-icon">
              <FaShoppingCart />
            </span>
          </div>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={monthlyData}
                margin={{
                  top: 10,
                  right: 15,
                  left: 5,
                  bottom: 5,
                }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="var(--chart-grid)"
                />

                <XAxis
                  dataKey="name"
                  stroke="var(--chart-muted)"
                  tickLine={false}
                  axisLine={false}
                />

                <YAxis
                  allowDecimals={false}
                  stroke="var(--chart-muted)"
                  tickLine={false}
                  axisLine={false}
                />

                <Tooltip
                  contentStyle={{
                    background: "var(--chart-tooltip-bg)",
                    border: "1px solid var(--admin-border)",
                    borderRadius: "12px",
                    color: "var(--admin-text)",
                  }}
                />

                <Bar
                  dataKey="orders"
                  fill="#22D3EE"
                  radius={[7, 7, 0, 0]}
                  maxBarSize={48}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="analytics-panel recent-orders-panel">
          <div className="panel-header">
            <div>
              <h2>Recent Orders</h2>
              <p>Latest customer transactions</p>
            </div>

            <span className="panel-icon">
              <FaClock />
            </span>
          </div>

          <div className="recent-orders-table">
            {recentOrders.length > 0 ? (
              <table>
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Payment</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order._id}>
                      <td>
                        #{String(order._id || "")
                          .slice(-7)
                          .toUpperCase()}
                      </td>

                      <td>
                        {order.customerName ||
                          order.user?.name ||
                          order.name ||
                          "Customer"}
                      </td>

                      <td>{formatDate(order.createdAt)}</td>

                      <td>{formatCurrency(order.totalAmount)}</td>

                      <td>{order.paymentStatus || "Pending"}</td>

                      <td>
                        <span
                          className={`order-status-badge ${
                            (order.orderStatus || "Pending").toLowerCase()
                          }`}
                        >
                          {order.orderStatus || "Pending"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="chart-empty">
                No recent orders available.
              </div>
            )}
          </div>
        </section>

        <footer className="dashboard-footer">
          <span>© {new Date().getFullYear()} ShopSphere Admin</span>
          <span>Analytics Dashboard</span>
        </footer>
      </main>
    </div>
  );
}

export default AdminDashboard;
