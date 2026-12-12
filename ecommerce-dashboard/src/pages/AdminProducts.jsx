
import React, { useEffect, useMemo, useState } from "react";
import adminAPI from "../api/adminApi";
import AdminSidebar from "../components/AdminSidebar";
import "./AdminProducts.css";

const EMPTY_FORM = {
  image: "",
  name: "",
  description: "",
  price: "",
  category: "",
};

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [formData, setFormData] = useState(EMPTY_FORM);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await adminAPI.get("/products");
      const data = response.data;

      const productList = Array.isArray(data)
        ? data
        : Array.isArray(data?.products)
        ? data.products
        : Array.isArray(data?.data)
        ? data.data
        : [];

      setProducts(productList);
    } catch (err) {
      console.error("Fetch Products Error:", err);
      setError(
        err.response?.data?.message || "Unable to load products. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const categories = useMemo(() => {
    const values = products
      .map((product) => product.category)
      .filter(Boolean);

    return ["All", ...new Set(values)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const term = search.toLowerCase().trim();

      const matchesSearch =
        !term ||
        product.name?.toLowerCase().includes(term) ||
        product.description?.toLowerCase().includes(term) ||
        product.category?.toLowerCase().includes(term);

      const matchesCategory =
        categoryFilter === "All" ||
        product.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [products, search, categoryFilter]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const openAddForm = () => {
    setEditId(null);
    setFormData({ ...EMPTY_FORM });
    setShowForm(true);
  };

  const editProduct = (product) => {
    setEditId(product._id);
    setFormData({
      image: product.image || "",
      name: product.name || "",
      description: product.description || "",
      price: product.price ?? "",
      category: product.category || "",
    });
    setShowForm(true);
  };

  const closeForm = () => {
    if (saving) return;
    setShowForm(false);
    setEditId(null);
    setFormData({ ...EMPTY_FORM });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const price = Number(formData.price);

    if (!Number.isFinite(price) || price < 0) {
      alert("Please enter a valid product price.");
      return;
    }

    try {
      setSaving(true);

      const productData = {
        ...formData,
        price,
      };

      if (editId) {
        await adminAPI.put(`/products/${editId}`, productData);
        alert("Product updated successfully!");
      } else {
        await adminAPI.post("/products", productData);
        alert("Product added successfully!");
      }

      setShowForm(false);
      setEditId(null);
      setFormData({ ...EMPTY_FORM });

      await fetchProducts();
    } catch (err) {
      console.error("Save Product Error:", err);
      alert(err.response?.data?.message || "Unable to save product.");
    } finally {
      setSaving(false);
    }
  };

  const deleteProduct = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      await adminAPI.delete(`/products/${id}`);
      await fetchProducts();
      alert("Product deleted successfully!");
    } catch (err) {
      console.error("Delete Product Error:", err);
      alert(err.response?.data?.message || "Unable to delete product.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="admin-products-layout">
      <AdminSidebar />

      <main className="admin-products">
        <header className="admin-products-header">
          <div>
            <span className="products-eyebrow">INVENTORY MANAGEMENT</span>
            <h1>Products <span>Hub</span></h1>
            <p>Manage your store inventory, products and catalog.</p>
          </div>

          <button
            type="button"
            className="add-product-btn"
            onClick={openAddForm}
          >
            <span>＋</span> Add Product
          </button>
        </header>

        <section className="products-overview">
          <div className="products-overview-icon">▦</div>
          <div>
            <span>Total Products</span>
            <strong>{products.length}</strong>
          </div>
          <div className="products-overview-note">
            <span className="status-dot" />
            Inventory overview
          </div>
        </section>

        {showForm && (
          <section className="product-form-container">
            <div className="product-form-heading">
              <div>
                <span className="products-eyebrow">
                  {editId ? "UPDATE INVENTORY" : "NEW INVENTORY"}
                </span>
                <h2>{editId ? "Edit Product" : "Add New Product"}</h2>
                <p>Enter the product details below.</p>
              </div>

              <button
                type="button"
                className="form-close-btn"
                onClick={closeForm}
                disabled={saving}
                aria-label="Close form"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="product-form-grid">
                <label>
                  Product Name
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter product name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label>
                  Image URL
                  <input
                    type="url"
                    name="image"
                    placeholder="https://example.com/image.jpg"
                    value={formData.image}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label>
                  Price (₹)
                  <input
                    type="number"
                    name="price"
                    placeholder="Enter price"
                    value={formData.price}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    required
                  />
                </label>

                <label>
                  Category
                  <input
                    type="text"
                    name="category"
                    placeholder="e.g. Electronics"
                    value={formData.category}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label className="product-description-field">
                  Description
                  <textarea
                    name="description"
                    placeholder="Write a short product description..."
                    value={formData.description}
                    onChange={handleChange}
                    required
                  />
                </label>
              </div>

              <div className="product-form-buttons">
                <button type="submit" disabled={saving}>
                  {saving
                    ? "Saving..."
                    : editId
                    ? "Save Changes"
                    : "Add Product"}
                </button>

                <button
                  type="button"
                  className="cancel-product-btn"
                  onClick={closeForm}
                  disabled={saving}
                >
                  Cancel
                </button>
              </div>
            </form>
          </section>
        )}

        <section className="products-toolbar">
          <div>
            <h2>Product Catalog</h2>
            <p>{filteredProducts.length} products displayed</p>
          </div>

          <div className="products-filters">
            <div className="product-search">
              <span>⌕</span>
              <input
                type="search"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              aria-label="Filter by category"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category === "All" ? "All Categories" : category}
                </option>
              ))}
            </select>
          </div>
        </section>

        {loading ? (
          <div className="products-message">
            <div className="products-spinner" />
            <h3>Loading products...</h3>
            <p>Getting your inventory ready.</p>
          </div>
        ) : error ? (
          <div className="products-message products-error">
            <h3>Something went wrong</h3>
            <p>{error}</p>
            <button type="button" onClick={fetchProducts}>
              Try Again
            </button>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="products-message">
            <div className="products-empty-icon">▦</div>
            <h3>
              {products.length === 0
                ? "No products yet"
                : "No matching products"}
            </h3>
            <p>
              {products.length === 0
                ? "Add your first product to get started."
                : "Try changing your search or category filter."}
            </p>
            {products.length === 0 && (
              <button type="button" onClick={openAddForm}>
                + Add Your First Product
              </button>
            )}
          </div>
        ) : (
          <div className="admin-product-list">
            {filteredProducts.map((product) => (
              <article className="admin-product-card" key={product._id}>
                <div className="product-image-wrap">
                  <img
                    src={product.image || ""}
                    alt={product.name || "Product"}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                      e.currentTarget.nextSibling.style.display = "flex";
                    }}
                  />
                  <div className="product-image-fallback">
                    <span>▦</span>
                    <small>No image</small>
                  </div>
                  <span className="product-category-tag">
                    {product.category || "Uncategorized"}
                  </span>
                </div>

                <div className="product-card-content">
                  <h3>{product.name || "Untitled Product"}</h3>
                  <p className="product-description">
                    {product.description || "No description available."}
                  </p>

                  <div className="product-card-bottom">
                    <strong>
                      ₹{Number(product.price || 0).toLocaleString("en-IN")}
                    </strong>
                    <span className="product-status">In Catalog</span>
                  </div>

                  <div className="product-actions">
                    <button
                      type="button"
                      className="edit-product-btn"
                      onClick={() => editProduct(product)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      className="delete-product-btn"
                      onClick={() => deleteProduct(product._id)}
                      disabled={deletingId === product._id}
                    >
                      {deletingId === product._id ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default AdminProducts;
