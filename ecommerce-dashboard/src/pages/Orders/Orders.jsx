// import "./Orders.css";

// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// import {
//   FaBoxOpen,
//   FaTruck,
//   FaFileInvoice,
//   FaTimesCircle,
//   FaMapMarkerAlt,
//   FaClock,
//   FaCheckCircle,
//   FaEye,
// } from "react-icons/fa";

// import API from "../../services/api";

// function Orders() {
//   const navigate = useNavigate();

//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   // ==========================================
//   // GET MY ORDERS
//   // ==========================================

//   useEffect(() => {
//     const fetchOrders = async () => {
//       try {
//         const token = localStorage.getItem("token");

//         if (!token) {
//           alert("Please Login First");
//           navigate("/login");
//           return;
//         }

//         const response = await API.get("/orders", {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         console.log("✅ Orders:", response.data);

//         setOrders(response.data.orders || []);
//       } catch (error) {
//         console.error("❌ Orders Error:", error);

//         if (error.response?.status === 401) {
//           localStorage.removeItem("token");

//           alert("Session Expired. Please Login Again.");

//           navigate("/login");
//           return;
//         }

//         setError(
//           error.response?.data?.message ||
//             "Failed to load orders"
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchOrders();
//   }, [navigate]);


//     // ==========================================
//   // CANCEL ORDER
//   // ==========================================

//   const handleCancelOrder = async (orderId) => {
//     const confirmCancel = window.confirm(
//       "Are you sure you want to cancel this order?"
//     );

//     if (!confirmCancel) {
//       return;
//     }

//     try {
//       const token = localStorage.getItem("token");

//       if (!token) {
//         alert("Please Login First");
//         navigate("/login");
//         return;
//       }

//       const response = await API.put(
//         `/orders/${orderId}`,
//         {
//           orderStatus: "Cancelled",
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       console.log(
//         "✅ Order Cancelled:",
//         response.data
//       );

//       if (response.data.success) {
//         alert("Order Cancelled Successfully ❌");

//         // Update order status on screen
//         setOrders((prevOrders) =>
//           prevOrders.map((order) =>
//             order._id === orderId
//               ? {
//                   ...order,
//                   orderStatus: "Cancelled",
//                 }
//               : order
//           )
//         );
//       }
//     } catch (error) {
//       console.error(
//         "❌ Cancel Order Error:",
//         error
//       );

//       if (error.response?.status === 401) {
//         localStorage.removeItem("token");

//         alert(
//           "Session Expired. Please Login Again."
//         );

//         navigate("/login");
//         return;
//       }

//       alert(
//         error.response?.data?.message ||
//           "Failed to cancel order"
//       );
//     }
//   };
//   // ==========================================
//   // LOADING
//   // ==========================================

//   if (loading) {
//     return (
//       <div className="checkout-empty">
//         <h2>Loading Orders...</h2>
//       </div>
//     );
//   }

//   // ==========================================
//   // ERROR
//   // ==========================================

//   if (error) {
//     return (
//       <div className="checkout-empty">
//         <h2>{error}</h2>

//         <button
//           className="back-btn"
//           onClick={() => navigate("/products")}
//         >
//           Continue Shopping
//         </button>
//       </div>
//     );
//   }

//   // ==========================================
//   // NO ORDERS
//   // ==========================================

//   if (orders.length === 0) {
//     return (
//       <div className="checkout-empty">
//         <h2>No Orders Found</h2>

//         <p>You haven't placed any orders yet.</p>

//         <button
//           className="back-btn"
//           onClick={() => navigate("/products")}
//         >
//           Continue Shopping
//         </button>
//       </div>
//     );
//   }

//   // ==========================================
//   // ORDERS UI
//   // ==========================================

//   return (
//     <section className="orders-page">
//       <div className="orders-container">

//         {/* HEADER */}

//         <div className="orders-header">
//           <h1>
//             <FaBoxOpen />
//             My Orders
//           </h1>

//           <p>
//             Track your purchases and order status.
//           </p>
//         </div>

//         {/* ORDERS */}

//         {orders.map((order) => (
//           <div
//             className="order-card"
//             key={order._id}
//           >

//             {/* IMAGE */}

//             <div className="order-image">
//               <img
//                 src={
//                   order.products?.[0]?.product?.image
//                 }
//                 alt={
//                   order.products?.[0]?.product?.name ||
//                   "Product"
//                 }
//               />
//             </div>

//             {/* DETAILS */}

//             <div className="order-details">

//               <span className="order-category">
//                 {
//                   order.products?.[0]?.product
//                     ?.category
//                 }
//               </span>

//               <h2>
//                 {
//                   order.products?.[0]?.product
//                     ?.name
//                 }
//               </h2>

//               <p>
//                 <strong>Order ID :</strong>{" "}
//                 {order._id}
//               </p>

//               <p>
//                 <strong>Quantity :</strong>{" "}
//                 {order.products?.reduce(
//                   (total, item) =>
//                     total +
//                     Number(item.quantity || 0),
//                   0
//                 )}
//               </p>

//               <p>
//                 <strong>Payment :</strong>{" "}
//                 {order.paymentMethod}
//               </p>

//               <p>
//                 <strong>Total :</strong>{" "}
//                 ₹{order.totalAmount}
//               </p>

//               <p>
//                 <FaMapMarkerAlt /> Home Delivery
//               </p>

//             </div>

//             {/* PRICE */}

//             <div className="order-price">

//               <h2>
//                 ₹{order.totalAmount}
//               </h2>

//               <span>
//                 {order.paymentMethod}
//               </span>

//             </div>

//             {/* STATUS */}

//             <div className="order-status">

//               <div
//                 className={`status ${
//                   order.orderStatus === "Delivered"
//                     ? "delivered"
//                     : order.orderStatus === "Cancelled"
//                     ? "cancelled"
//                     : "processing"
//                 }`}
//               >

//                 {order.orderStatus === "Delivered" ? (
//                   <FaCheckCircle />
//                 ) : order.orderStatus === "Cancelled" ? (
//                   <FaTimesCircle />
//                 ) : (
//                   <FaClock />
//                 )}

//                 {order.orderStatus}
//               </div>

//               <div className="order-buttons">

//                 {/* VIEW DETAILS */}

//                 <button
//                   className="details-btn"
//                   onClick={() =>
//                     navigate(
//                       `/order-details/${order._id}`
//                     )
//                   }
//                 >
//                   <FaEye />
//                   View Details
//                 </button>

//                 {/* TRACK ORDER */}

//                 <button
//                   className="track-btn"
//                   onClick={() =>
//                     alert(
//                       `Order Status: ${order.orderStatus}`
//                     )
//                   }
//                 >
//                   <FaTruck />
//                   Track Order
//                 </button>

//                 {/* INVOICE */}

//                 <button
//   className="invoice-btn"
//   onClick={() =>
//     navigate(`/invoice/${order._id}`)
//   }
// >
//   <FaFileInvoice />
//   Invoice
// </button>

//                 {/* CANCEL */}

//                 <button
//   className="cancel-btn"
//   onClick={() =>
//     handleCancelOrder(order._id)
//   }
//   disabled={
//     order.orderStatus === "Delivered" ||
//     order.orderStatus === "Cancelled"
//   }
// >
//   <FaTimesCircle />
//   {order.orderStatus === "Cancelled"
//     ? "Cancelled"
//     : order.orderStatus === "Delivered"
//     ? "Delivered"
//     : "Cancel"}
// </button>
//               </div>

//             </div>

//           </div>
//         ))}

//       </div>
//     </section>
//   );
// }

// export default Orders;


import "./Orders.css";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaBoxOpen,
  FaTruck,
  FaFileInvoice,
  FaTimesCircle,
  FaMapMarkerAlt,
  FaClock,
  FaCheckCircle,
  FaEye,
  FaCreditCard,
  FaCalendarAlt,
  FaShoppingBag,
} from "react-icons/fa";

import API from "../../services/api";

function Orders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const formatPrice = (amount) =>
    Number(amount || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    });

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // ==========================================
  // GET MY ORDERS
  // ==========================================

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          alert("Please Login First");
          navigate("/login");
          return;
        }

        const response = await API.get("/orders", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        console.log("Orders:", response.data);

        setOrders(response.data.orders || []);
      } catch (error) {
        console.error("Orders Error:", error);

        if (error.response?.status === 401) {
          localStorage.removeItem("token");

          alert("Session Expired. Please Login Again.");

          navigate("/login");
          return;
        }

        setError(
          error.response?.data?.message ||
            "Failed to load orders"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [navigate]);

  // ==========================================
  // CANCEL ORDER
  // ==========================================

  const handleCancelOrder = async (orderId) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (!confirmCancel) return;

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please Login First");
        navigate("/login");
        return;
      }

      const response = await API.put(
        `/orders/${orderId}`,
        {
          orderStatus: "Cancelled",
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        alert("Order Cancelled Successfully!");

        setOrders((prevOrders) =>
          prevOrders.map((order) =>
            order._id === orderId
              ? {
                  ...order,
                  orderStatus: "Cancelled",
                }
              : order
          )
        );
      }
    } catch (error) {
      console.error("Cancel Order Error:", error);

      if (error.response?.status === 401) {
        localStorage.removeItem("token");

        alert("Session Expired. Please Login Again.");

        navigate("/login");
        return;
      }

      alert(
        error.response?.data?.message ||
          "Failed to cancel order"
      );
    }
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="orders-empty">
        <div className="orders-loader">
          <FaBoxOpen />
        </div>

        <h2>Loading Your Orders...</h2>

        <p>Please wait while we fetch your purchases.</p>
      </div>
    );
  }

  // ==========================================
  // ERROR
  // ==========================================

  if (error) {
    return (
      <div className="orders-empty">
        <FaBoxOpen className="empty-icon" />

        <h2>{error}</h2>

        <button
          className="back-btn"
          onClick={() => navigate("/products")}
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  // ==========================================
  // NO ORDERS
  // ==========================================

  if (orders.length === 0) {
    return (
      <div className="orders-empty">
        <FaShoppingBag className="empty-icon" />

        <h2>No Orders Found</h2>

        <p>You haven't placed any orders yet.</p>

        <button
          className="back-btn"
          onClick={() => navigate("/products")}
        >
          <FaShoppingBag />
          Continue Shopping
        </button>
      </div>
    );
  }

  // ==========================================
  // ORDERS UI
  // ==========================================

  return (
    <section className="orders-page">
      <div className="orders-container">

        {/* HEADER */}

        <div className="orders-header">
          <div>
            <span className="orders-subtitle">
              YOUR SHOPSPHERE ACCOUNT
            </span>

            <h1>
              <FaBoxOpen />
              My Orders
            </h1>

            <p>
              Track your purchases and manage your orders.
            </p>
          </div>

          <div className="orders-count">
            <span>Total Orders</span>
            <strong>{orders.length}</strong>
          </div>
        </div>

        {/* ORDER LIST */}

        <div className="orders-list">

          {orders.map((order) => {
            const products = order.products || [];

            const totalQuantity = products.reduce(
              (total, item) =>
                total + Number(item.quantity || 0),
              0
            );

            const firstProduct = products[0]?.product;

            const status = order.orderStatus || "Pending";

            const paymentStatus =
              order.paymentStatus ||
              (order.paymentMethod === "COD"
                ? "Pending"
                : "Paid");

            const statusClass = status
              .toLowerCase()
              .replace(/\s+/g, "-");

            return (
              <div className="order-card" key={order._id}>

                {/* PRODUCT IMAGE */}

                <div className="order-image">
                  {firstProduct?.image ? (
                    <img
                      src={firstProduct.image}
                      alt={firstProduct.name || "Product"}
                    />
                  ) : (
                    <div className="order-image-placeholder">
                      <FaBoxOpen />
                    </div>
                  )}
                </div>

                {/* ORDER DETAILS */}

                <div className="order-info">

                  <span className="order-category">
                    {firstProduct?.category || "SHOPSPHERE ORDER"}
                  </span>

                  <h2>
                    {firstProduct?.name || "Your Order"}
                    {products.length > 1 &&
                      ` + ${products.length - 1} more`}
                  </h2>

                  <div className="order-meta">
                    <p>
                      <FaCalendarAlt />
                      {formatDate(order.createdAt)}
                    </p>

                    <p>
                      <FaBoxOpen />
                      {totalQuantity} Items
                    </p>

                    <p>
                      <FaCreditCard />
                      {order.paymentMethod || "COD"}
                    </p>

                    <p>
                      <FaMapMarkerAlt />
                      Home Delivery
                    </p>
                  </div>

                  <p className="order-id">
                    <strong>Order ID:</strong>{" "}
                    {order._id}
                  </p>

                  {/* PRODUCT LIST */}

                  {products.length > 0 && (
                    <div className="order-product-list">
                      {products.map((item, index) => (
                        <div
                          className="order-product-item"
                          key={item._id || item.product?._id || index}
                        >
                          <span>
                            {item.product?.name || "Product"}
                          </span>

                          <strong>
                            Qty: {item.quantity || 0}
                          </strong>
                        </div>
                      ))}
                    </div>
                  )}

                </div>

                {/* PRICE AND PAYMENT */}

                <div className="order-price">

                  <span>Total Amount</span>

                  <h2>
                    ₹{formatPrice(order.totalAmount)}
                  </h2>

                  <span className="payment-method">
                    {order.paymentMethod || "COD"}
                  </span>

                  <span
                    className={`payment-status ${
                      paymentStatus.toLowerCase() === "paid"
                        ? "paid"
                        : "pending"
                    }`}
                  >
                    Payment: {paymentStatus}
                  </span>

                </div>

                {/* STATUS AND ACTIONS */}

                <div className="order-status">

                  <div
                    className={`status ${statusClass}`}
                  >
                    {status === "Delivered" ? (
                      <FaCheckCircle />
                    ) : status === "Cancelled" ? (
                      <FaTimesCircle />
                    ) : (
                      <FaClock />
                    )}

                    {status}
                  </div>

                  <div className="order-buttons">

                    <button
                      className="details-btn"
                      onClick={() =>
                        navigate(`/order-details/${order._id}`)
                      }
                    >
                      <FaEye />
                      Details
                    </button>

                    <button
                      className="track-btn"
                      onClick={() =>
                        alert(`Order Status: ${status}`)
                      }
                    >
                      <FaTruck />
                      Track
                    </button>

                    <button
                      className="invoice-btn"
                      onClick={() =>
                        navigate(`/invoice/${order._id}`)
                      }
                    >
                      <FaFileInvoice />
                      Invoice
                    </button>

                    <button
                      className="cancel-btn"
                      onClick={() =>
                        handleCancelOrder(order._id)
                      }
                      disabled={
                        status === "Delivered" ||
                        status === "Cancelled"
                      }
                    >
                      <FaTimesCircle />

                      {status === "Cancelled"
                        ? "Cancelled"
                        : status === "Delivered"
                        ? "Delivered"
                        : "Cancel"}
                    </button>

                  </div>
                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default Orders;
