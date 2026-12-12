
import React, { useEffect, useMemo, useState } from "react";
import adminAPI from "../api/adminApi";
import AdminSidebar from "../components/AdminSidebar";
import "./AdminUsers.css";

function AdminUsers() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [deletingId, setDeletingId] = useState(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await adminAPI.get("/admin/users");
      const data = response.data;

      setUsers(
        Array.isArray(data)
          ? data
          : Array.isArray(data.users)
            ? data.users
            : []
      );
    } catch (err) {
      console.error("Fetch Users Error:", err);
      setError(
        err.response?.data?.message || "Failed to load users."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const adminCount = users.filter(
    (user) => user.role === "admin"
  ).length;

  const customerCount = users.filter(
    (user) => (user.role || "customer") === "customer"
  ).length;

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const name = (user.name || "").toLowerCase();
      const email = (user.email || "").toLowerCase();
      const role = (user.role || "customer").toLowerCase();

      const matchesSearch =
        name.includes(search.toLowerCase()) ||
        email.includes(search.toLowerCase()) ||
        (user._id || "").toLowerCase().includes(search.toLowerCase());

      const matchesRole =
        roleFilter === "all" || role === roleFilter;

      return matchesSearch && matchesRole;
    });
  }, [users, search, roleFilter]);

  const deleteUser = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user? This action cannot be undone."
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);

      const response = await adminAPI.delete(`/admin/users/${id}`);

      setUsers((prev) => prev.filter((user) => user._id !== id));

      window.alert(
        response.data.message || "User deleted successfully."
      );
    } catch (err) {
      console.error("Delete User Error:", err);
      window.alert(
        err.response?.data?.message || "User delete failed."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const getInitials = (name) => {
    if (!name) return "U";

    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("");
  };

  const formatDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "—";

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="admin-users-layout">
      <AdminSidebar />

      <main className="admin-users">
        {/* HEADER */}
        <div className="admin-users-header">
          <div>
            <span className="users-eyebrow">
              USER MANAGEMENT
            </span>

            <h1>Manage Users</h1>

            <p className="admin-users-subtitle">
              Monitor and manage your ShopSphere community.
            </p>
          </div>

          <button
            type="button"
            className="users-refresh-btn"
            onClick={fetchUsers}
            disabled={loading}
          >
            <span className={loading ? "refresh-spinning" : ""}>
              ↻
            </span>
            Refresh
          </button>
        </div>

        {/* OVERVIEW CARDS */}
        <section className="users-overview">
          <div className="users-stat-card">
            <div className="users-stat-top">
              <span>Total Users</span>
              <span className="users-stat-icon purple">♙</span>
            </div>

            <h2>{users.length}</h2>
            <p>Registered accounts</p>
          </div>

          <div className="users-stat-card">
            <div className="users-stat-top">
              <span>Customers</span>
              <span className="users-stat-icon cyan">♧</span>
            </div>

            <h2>{customerCount}</h2>
            <p>Customer accounts</p>
          </div>

          <div className="users-stat-card">
            <div className="users-stat-top">
              <span>Administrators</span>
              <span className="users-stat-icon pink">♛</span>
            </div>

            <h2>{adminCount}</h2>
            <p>Admin accounts</p>
          </div>
        </section>

        {/* TOOLBAR */}
        <section className="users-toolbar">
          <div>
            <h3>All Users</h3>
            <p>
              {filteredUsers.length} of {users.length} accounts
            </p>
          </div>

          <div className="users-filters">
            <div className="users-search">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search name, email or ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              aria-label="Filter users by role"
            >
              <option value="all">All Roles</option>
              <option value="customer">Customers</option>
              <option value="admin">Admins</option>
            </select>
          </div>
        </section>

        {/* LOADING */}
        {loading && (
          <div className="users-message">
            <div className="users-spinner"></div>
            <p>Loading users...</p>
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="users-message users-error">
            <span>!</span>
            <h3>Unable to load users</h3>
            <p>{error}</p>

            <button type="button" onClick={fetchUsers}>
              Try Again
            </button>
          </div>
        )}

        {/* EMPTY */}
        {!loading && !error && filteredUsers.length === 0 && (
          <div className="users-message users-empty">
            <div>♙</div>
            <h3>
              {users.length === 0
                ? "No Users Found"
                : "No Matching Users"}
            </h3>
            <p>
              {users.length === 0
                ? "Registered users will appear here."
                : "Try changing your search or role filter."}
            </p>
          </div>
        )}

        {/* TABLE */}
        {!loading && !error && filteredUsers.length > 0 && (
          <div className="admin-users-table-container">
            <table className="admin-users-table">
              <thead>
                <tr>
                  <th>USER</th>
                  <th>USER ID</th>
                  <th>EMAIL ADDRESS</th>
                  <th>ROLE</th>
                  <th>JOINED</th>
                  <th>ACTION</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.map((user) => {
                  const role = user.role || "customer";

                  return (
                    <tr key={user._id}>
                      <td>
                        <div className="user-profile-cell">
                          <div className="user-avatar">
                            {getInitials(user.name)}
                          </div>

                          <div className="user-profile-info">
                            <strong>{user.name || "Unnamed User"}</strong>
                            <span>ShopSphere Member</span>
                          </div>
                        </div>
                      </td>

                      <td>
                        <span
                          className="user-id"
                          title={user._id}
                        >
                          {user._id
                            ? `${user._id.slice(0, 10)}...`
                            : "—"}
                        </span>
                      </td>

                      <td className="user-email">
                        {user.email || "—"}
                      </td>

                      <td>
                        <span className={`user-role ${role}`}>
                          <span className="role-dot"></span>
                          {role}
                        </span>
                      </td>

                      <td className="user-joined">
                        {formatDate(user.createdAt)}
                      </td>

                      <td>
                        {role !== "admin" ? (
                          <button
                            type="button"
                            className="delete-user-btn"
                            onClick={() => deleteUser(user._id)}
                            disabled={deletingId === user._id}
                          >
                            {deletingId === user._id
                              ? "Deleting..."
                              : "Delete"}
                          </button>
                        ) : (
                          <span className="protected-user">
                            Protected
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <div className="users-footer">
          <span>
            <span className="users-live-dot"></span>
            User management system
          </span>

          <span>ShopSphere Admin Panel</span>
        </div>
      </main>
    </div>
  );
}

export default AdminUsers;
