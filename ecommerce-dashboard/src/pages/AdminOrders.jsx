
import React, { useEffect, useMemo, useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import adminAPI from "../api/adminApi";
import "./AdminOrders.css";

const ORDER_STATUSES = [
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await adminAPI.get("/admin/orders");
      const data = response.data;

      const orderList = Array.isArray(data)
        ? data
        : Array.isArray(data?.orders)
        ? data.orders
        : [];

      setOrders(orderList);
    } catch (err) {
      console.error("Fetch Orders Error:", err);
      setError(
        err.response?.data?.message || "Failed to load orders. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const filteredOrders = useMemo(() => {
    const term = search.toLowerCase().trim();

    return orders.filter((order) => {
      const customerName = order.user?.name || "";
      const customerEmail = order.user?.email || "";
      const orderId = order._id || "";

      const matchesSearch =
        !term ||
        customerName.toLowerCase().includes(term) ||
        customerEmail.toLowerCase().includes(term) ||
        orderId.toLowerCase().includes(term);

      const matchesStatus =
        statusFilter === "All" ||
        (order.orderStatus || "Pending") === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, statusFilter]);

  const updateOrderStatus = async (id, orderStatus) => {
    try {
      setUpdatingId(id);

      await adminAPI.patch(`/admin/orders/${id}/status`, {
        orderStatus,
      });

      setOrders((prev) =>
        prev.map((order) =>
          order._id === id ? { ...order, orderStatus } : order
        )
      );
    } catch (err) {
      console.error("Update Order Error:", err);
      alert(err.response?.data?.message || "Status update failed.");
      await fetchOrders();
    } finally {
      setUpdatingId(null);
    }
  };

  const deleteOrder = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this order?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);

      await adminAPI.delete(`/admin/orders/${id}`);

      setOrders((prev) => prev.filter((order) => order._id !== id));
      alert("Order deleted successfully.");
    } catch (err) {
      console.error("Delete Order Error:", err);
      alert(err.response?.data?.message || "Order delete failed.");
    } finally {
      setDeletingId(null);
    }
  };

  const getStatusClass = (status) => {
    return (status || "Pending").toLowerCase().replace(/\s+/g, "-");
  };

  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN")}`;

  return (
    <div className="admin-orders-layout">
      <AdminSidebar />

      <main className="admin-orders">
        <header className="admin-orders-header">
          <div>
            <span className="orders-eyebrow">STORE MANAGEMENT</span>
            <h1>Orders <span>Hub</span></h1>
            <p>Track, manage and monitor all customer orders.</p>
          </div>

          <button
            type="button"
            className="orders-refresh-btn"
            onClick={fetchOrders}
            disabled={loading}
          >
            ↻ Refresh
          </button>
        </header>

        <section className="orders-overview">
          <div className="orders-overview-icon">▤</div>
          <div>
            <span>Total Orders</span>
            <strong>{orders.length}</strong>
          </div>
          <div className="orders-overview-note">
            <span className="orders-live-dot" />
            Order management
          </div>
        </section>

        <section className="orders-toolbar">
          <div>
            <h2>All Orders</h2>
            <p>{filteredOrders.length} orders displayed</p>
          </div>

          <div className="orders-filters">
            <div className="orders-search">
              <span>⌕</span>
              <input
                type="search"
                placeholder="Search ID, customer, email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter orders by status"
            >
              <option value="All">All Statuses</option>
              {ORDER_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </section>

        {loading ? (
          <div className="orders-message">
            <div className="orders-spinner" />
            <h3>Loading orders...</h3>
            <p>Getting your latest order information.</p>
          </div>
        ) : error ? (
          <div className="orders-message orders-error">
            <h3>Unable to load orders</h3>
            <p>{error}</p>
            <button type="button" onClick={fetchOrders}>
              Try Again
            </button>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="orders-message">
            <div className="orders-empty-icon">▤</div>
            <h3>
              {orders.length === 0 ? "No orders yet" : "No matching orders"}
            </h3>
            <p>
              {orders.length === 0
                ? "Customer orders will appear here."
                : "Try changing your search or status filter."}
            </p>
          </div>
        ) : (
          <div className="admin-orders-table-container">
            <table className="admin-orders-table">
              <thead>
                <tr>
                  <th>ORDER ID</th>
                  <th>CUSTOMER</th>
                  <th>PRODUCTS</th>
                  <th>TOTAL</th>
                  <th>PAYMENT</th>
                  <th>ORDER STATUS</th>
                  <th>ACTION</th>
                </tr>
              </thead>

              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order._id}>
                    <td>
                      <span
                        className="order-id"
                        title={order._id}
                      >
                        #{String(order._id || "").slice(-8).toUpperCase()}
                      </span>
                    </td>

                    <td>
                      <div className="order-customer">
                        <div className="customer-avatar">
                          {(order.user?.name || "U")
                            .charAt(0)
                            .toUpperCase()}
                        </div>
                        <div className="customer-details">
                          <strong>{order.user?.name || "N/A"}</strong>
                          <span>{order.user?.email || "N/A"}</span>
                        </div>
                      </div>
                    </td>

                    <td>
                      <div className="order-products">
                        {order.products?.length ? (
                          order.products.map((item, index) => (
                            <div
                              className="order-product-item"
                              key={item._id || index}
                            >
                              <span>
                                {item.product?.name || item.name || "Product"}
                              </span>
                              <small>× {item.quantity || 1}</small>
                            </div>
                          ))
                        ) : (
                          <span className="order-muted">No product details</span>
                        )}
                      </div>
                    </td>

                    <td>
                      <strong className="order-total">
                        {formatCurrency(order.totalAmount)}
                      </strong>
                    </td>

                    <td>
                      <span
                        className={`order-badge payment-${getStatusClass(
                          order.paymentStatus
                        )}`}
                      >
                        {order.paymentStatus || "Pending"}
                      </span>
                    </td>

                    <td>
                      <div className="order-status-control">
                        <span
                          className={`order-badge status-${getStatusClass(
                            order.orderStatus
                          )}`}
                        >
                          {order.orderStatus || "Pending"}
                        </span>

                        <select
                          value={order.orderStatus || "Pending"}
                          disabled={updatingId === order._id}
                          onChange={(e) =>
                            updateOrderStatus(order._id, e.target.value)
                          }
                          aria-label={`Update order status for ${order._id}`}
                        >
                          {ORDER_STATUSES.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </div>
                    </td>

                    <td>
                      <button
                        type="button"
                        className="delete-order-btn"
                        onClick={() => deleteOrder(order._id)}
                        disabled={
                          deletingId === order._id ||
                          updatingId === order._id
                        }
                      >
                        {deletingId === order._id ? "Deleting..." : "Delete"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

export default AdminOrders;
