 


// import "./OrderDetails.css";

// import { useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";

// import {
//   FaBoxOpen,
//   FaMapMarkerAlt,
//   FaCreditCard,
//   FaCheckCircle,
//   FaClock,
//   FaTimesCircle,
//   FaArrowLeft,
//   FaTruck,
// } from "react-icons/fa";

// import API from "../../services/api";

// function OrderDetails() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [order, setOrder] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchOrder = async () => {
//       try {
//         const token = localStorage.getItem("token");

//         if (!token) {
//           alert("Please Login First");
//           navigate("/login");
//           return;
//         }

//         const response = await API.get(`/orders/${id}`, {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         console.log("✅ Order Details:", response.data);

//         setOrder(response.data.order);
//       } catch (error) {
//         console.error("❌ Order Details Error:", error);

//         if (error.response?.status === 401) {
//           localStorage.removeItem("token");

//           alert("Session Expired. Please Login Again.");

//           navigate("/login");
//           return;
//         }

//         setError(
//           error.response?.data?.message ||
//             "Failed to load order details"
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchOrder();
//   }, [id, navigate]);

//   if (loading) {
//     return (
//       <div className="order-details-empty">
//         <h2>Loading Order Details...</h2>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="order-details-empty">
//         <h2>{error}</h2>

//         <button
//           onClick={() => navigate("/orders")}
//           className="back-order-btn"
//         >
//           <FaArrowLeft />
//           Back to Orders
//         </button>
//       </div>
//     );
//   }

//   if (!order) {
//     return (
//       <div className="order-details-empty">
//         <h2>Order Not Found</h2>

//         <button
//           onClick={() => navigate("/orders")}
//           className="back-order-btn"
//         >
//           <FaArrowLeft />
//           Back to Orders
//         </button>
//       </div>
//     );
//   }

//   // ==========================================
//   // STATUS TIMELINE
//   // ==========================================

//   const statusSteps = [
//     {
//       name: "Pending",
//       icon: <FaClock />,
//       description: "Order placed",
//     },
//     {
//       name: "Processing",
//       icon: <FaBoxOpen />,
//       description: "Order is being prepared",
//     },
//     {
//       name: "Shipped",
//       icon: <FaTruck />,
//       description: "Order is on the way",
//     },
//     {
//       name: "Delivered",
//       icon: <FaCheckCircle />,
//       description: "Order delivered",
//     },
//   ];

//   const currentStatusIndex = statusSteps.findIndex(
//     (step) => step.name === order.orderStatus
//   );

//   const getStatusIcon = () => {
//     if (order.orderStatus === "Delivered") {
//       return <FaCheckCircle />;
//     }

//     if (order.orderStatus === "Cancelled") {
//       return <FaTimesCircle />;
//     }

//     return <FaClock />;
//   };

//   return (
//     <section className="order-details-page">
//       <div className="order-details-container">

//         {/* BACK BUTTON */}

//         <button
//           className="back-order-btn"
//           onClick={() => navigate("/orders")}
//         >
//           <FaArrowLeft />
//           Back to Orders
//         </button>

//         {/* HEADER */}

//         <div className="order-details-header">
//           <div>
//             <h1>
//               <FaBoxOpen />
//               Order Details
//             </h1>

//             <p>
//               Order ID: <strong>{order._id}</strong>
//             </p>
//           </div>

//           <div
//             className={`order-status-badge ${
//               order.orderStatus === "Delivered"
//                 ? "delivered"
//                 : order.orderStatus === "Cancelled"
//                 ? "cancelled"
//                 : "processing"
//             }`}
//           >
//             {getStatusIcon()}
//             {order.orderStatus}
//           </div>
//         </div>

//         {/* ==========================================
//               ORDER STATUS TIMELINE
//         ========================================== */}

//         <div className="order-timeline-card">

//           <div className="timeline-heading">
//             <h2>
//               <FaTruck />
//               Order Status
//             </h2>

//             <span>
//               {order.orderStatus}
//             </span>
//           </div>

//           {order.orderStatus === "Cancelled" ? (
//             <div className="cancelled-timeline">

//               <div className="cancelled-icon">
//                 <FaTimesCircle />
//               </div>

//               <div>
//                 <h3>Order Cancelled</h3>

//                 <p>
//                   This order has been cancelled.
//                 </p>
//               </div>

//             </div>
//           ) : (
//             <div className="order-timeline">

//               {statusSteps.map((step, index) => {

//                 const isCompleted =
//                   currentStatusIndex >= index;

//                 const isCurrent =
//                   currentStatusIndex === index;

//                 return (
//                   <div
//                     className={`timeline-step ${
//                       isCompleted
//                         ? "completed"
//                         : ""
//                     } ${
//                       isCurrent
//                         ? "current"
//                         : ""
//                     }`}
//                     key={step.name}
//                   >

//                     <div className="timeline-icon">
//                       {isCompleted ? (
//                         index <
//                         currentStatusIndex ? (
//                           <FaCheckCircle />
//                         ) : (
//                           step.icon
//                         )
//                       ) : (
//                         step.icon
//                       )}
//                     </div>

//                     <div className="timeline-content">

//                       <h3>
//                         {step.name}
//                       </h3>

//                       <p>
//                         {isCurrent
//                           ? "Current Status"
//                           : step.description}
//                       </p>

//                     </div>

//                     {index <
//                       statusSteps.length - 1 && (
//                       <div
//                         className={`timeline-line ${
//                           currentStatusIndex >
//                           index
//                             ? "active"
//                             : ""
//                         }`}
//                       />
//                     )}

//                   </div>
//                 );
//               })}

//             </div>
//           )}

//         </div>

//         {/* MAIN GRID */}

//         <div className="order-details-grid">

//           {/* PRODUCTS */}

//           <div className="order-products-section">

//             <h2>Ordered Products</h2>

//             {order.products?.map((item) => {

//               const product = item.product;

//               return (
//                 <div
//                   className="order-product-card"
//                   key={
//                     item._id ||
//                     product?._id
//                   }
//                 >

//                   <div className="order-product-image">

//                     <img
//                       src={product?.image}
//                       alt={
//                         product?.name ||
//                         "Product"
//                       }
//                     />

//                   </div>

//                   <div className="order-product-info">

//                     <span>
//                       {product?.category}
//                     </span>

//                     <h3>
//                       {product?.name}
//                     </h3>

//                     <p>
//                       Quantity:{" "}
//                       <strong>
//                         {item.quantity}
//                       </strong>
//                     </p>

//                     <p>
//                       Price:{" "}
//                       <strong>
//                         ₹{product?.price || 0}
//                       </strong>
//                     </p>

//                   </div>

//                   <div className="order-product-total">

//                     <h3>
//                       ₹
//                       {Number(
//                         product?.price || 0
//                       ) *
//                         Number(
//                           item.quantity || 0
//                         )}
//                     </h3>

//                   </div>

//                 </div>
//               );
//             })}

//           </div>

//           {/* RIGHT SIDE */}

//           <div className="order-summary-section">

//             {/* ORDER SUMMARY */}

//             <div className="details-card">

//               <h2>
//                 Order Summary
//               </h2>

//               <div className="details-row">

//                 <span>
//                   Total Items
//                 </span>

//                 <strong>
//                   {order.products?.reduce(
//                     (total, item) =>
//                       total +
//                       Number(
//                         item.quantity || 0
//                       ),
//                     0
//                   )}
//                 </strong>

//               </div>

//               <div className="details-row">

//                 <span>
//                   Payment Method
//                 </span>

//                 <strong>
//                   <FaCreditCard />
//                   {order.paymentMethod}
//                 </strong>

//               </div>

//               <div className="details-row total-row">

//                 <span>
//                   Total Amount
//                 </span>

//                 <strong>
//                   ₹{order.totalAmount}
//                 </strong>

//               </div>

//             </div>

//             {/* SHIPPING ADDRESS */}

//             <div className="details-card">

//               <h2>
//                 <FaMapMarkerAlt />
//                 Shipping Address
//               </h2>

//               <p className="shipping-address">
//                 {order.shippingAddress}
//               </p>

//             </div>

//             {/* ORDER INFORMATION */}

//             <div className="details-card">

//               <h2>
//                 Order Information
//               </h2>

//               <div className="details-row">

//                 <span>
//                   Order Date
//                 </span>

//                 <strong>
//                   {new Date(
//                     order.createdAt
//                   ).toLocaleDateString(
//                     "en-IN"
//                   )}
//                 </strong>

//               </div>

//               <div className="details-row">

//                 <span>
//                   Order Status
//                 </span>

//                 <strong>
//                   {order.orderStatus}
//                 </strong>

//               </div>

//             </div>

//           </div>

//         </div>

//       </div>
//     </section>
//   );
// }

// export default OrderDetails;
 

import "./OrderDetails.css";

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  FaBoxOpen,
  FaMapMarkerAlt,
  FaCreditCard,
  FaCheckCircle,
  FaClock,
  FaTimesCircle,
  FaArrowLeft,
  FaTruck,
  FaCalendarAlt,
  FaShoppingBag,
  FaShieldAlt,
} from "react-icons/fa";

import API from "../../services/api";

function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==========================================
  // FORMAT PRICE
  // ==========================================

  const formatPrice = (amount) => {
    return `₹${Number(amount || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    })}`;
  };

  // ==========================================
  // FETCH ORDER DETAILS
  // ==========================================

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          alert("Please Login First");
          navigate("/login");
          return;
        }

        const response = await API.get(`/orders/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        console.log("Order Details:", response.data);

        setOrder(response.data.order);
      } catch (error) {
        console.error("Order Details Error:", error);

        if (error.response?.status === 401) {
          localStorage.removeItem("token");

          alert("Session Expired. Please Login Again.");

          navigate("/login");
          return;
        }

        setError(
          error.response?.data?.message ||
            "Failed to load order details"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id, navigate]);

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="order-details-empty">
        <div className="order-details-loader">
          <FaBoxOpen />
        </div>

        <h2>Loading Order Details...</h2>
        <p>Please wait while we fetch your order.</p>
      </div>
    );
  }

  // ==========================================
  // ERROR
  // ==========================================

  if (error) {
    return (
      <div className="order-details-empty">
        <div className="order-details-empty-icon">
          <FaTimesCircle />
        </div>

        <h2>{error}</h2>

        <button
          onClick={() => navigate("/orders")}
          className="back-order-btn"
        >
          <FaArrowLeft />
          Back to Orders
        </button>
      </div>
    );
  }

  // ==========================================
  // ORDER NOT FOUND
  // ==========================================

  if (!order) {
    return (
      <div className="order-details-empty">
        <div className="order-details-empty-icon">
          <FaBoxOpen />
        </div>

        <h2>Order Not Found</h2>

        <p>We could not find the requested order.</p>

        <button
          onClick={() => navigate("/orders")}
          className="back-order-btn"
        >
          <FaArrowLeft />
          Back to Orders
        </button>
      </div>
    );
  }

  // ==========================================
  // ORDER DATA
  // ==========================================

  const orderStatus = order.orderStatus || "Pending";

  const products = order.products || [];

  const totalItems = products.reduce(
    (total, item) =>
      total + Number(item.quantity || 0),
    0
  );

  const currentStatusIndex = [
    "Pending",
    "Processing",
    "Shipped",
    "Delivered",
  ].indexOf(orderStatus);

  const paymentStatus =
    order.paymentStatus ||
    (order.paymentMethod?.toLowerCase() === "cod"
      ? "Pending"
      : "Paid");

  const isPaid = paymentStatus.toLowerCase() === "paid";

  const orderDate = order.createdAt
    ? new Date(order.createdAt).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "Not Available";

  // ==========================================
  // STATUS TIMELINE
  // ==========================================

  const statusSteps = [
    {
      name: "Pending",
      icon: <FaClock />,
      description: "Your order has been placed.",
    },
    {
      name: "Processing",
      icon: <FaBoxOpen />,
      description: "Your order is being prepared.",
    },
    {
      name: "Shipped",
      icon: <FaTruck />,
      description: "Your order is on the way.",
    },
    {
      name: "Delivered",
      icon: <FaCheckCircle />,
      description: "Your order has been delivered.",
    },
  ];

  const getStatusIcon = () => {
    if (orderStatus === "Delivered") {
      return <FaCheckCircle />;
    }

    if (orderStatus === "Cancelled") {
      return <FaTimesCircle />;
    }

    return <FaClock />;
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <section className="order-details-page">
      <div className="order-details-container">

        {/* BACK BUTTON */}

        <button
          className="back-order-btn"
          onClick={() => navigate("/orders")}
        >
          <FaArrowLeft />
          Back to Orders
        </button>

        {/* HEADER */}

        <div className="order-details-header">
          <div className="order-details-heading">
            <span className="order-details-subtitle">
              SHOPSPHERE / MY ORDERS
            </span>

            <h1>
              <FaBoxOpen />
              Order Details
            </h1>

            <p>
              Order ID:
              <strong>{order._id}</strong>
            </p>
          </div>

          <div
            className={`order-status-badge ${
              orderStatus.toLowerCase()
            }`}
          >
            {getStatusIcon()}
            {orderStatus}
          </div>
        </div>

        {/* ORDER TIMELINE */}

        <div className="order-timeline-card">

          <div className="timeline-heading">
            <div>
              <span className="section-eyebrow">
                DELIVERY PROGRESS
              </span>

              <h2>
                <FaTruck />
                Order Status
              </h2>
            </div>

            <span className="timeline-current-status">
              {orderStatus}
            </span>
          </div>

          {orderStatus === "Cancelled" ? (
            <div className="cancelled-timeline">
              <div className="cancelled-icon">
                <FaTimesCircle />
              </div>

              <div>
                <h3>Order Cancelled</h3>

                <p>
                  This order has been cancelled.
                </p>
              </div>
            </div>
          ) : (
            <div className="order-timeline">

              {statusSteps.map((step, index) => {
                const isCompleted =
                  currentStatusIndex >= index &&
                  currentStatusIndex !== -1;

                const isCurrent =
                  currentStatusIndex === index;

                return (
                  <div
                    className={`timeline-step ${
                      isCompleted ? "completed" : ""
                    } ${
                      isCurrent ? "current" : ""
                    }`}
                    key={step.name}
                  >
                    <div className="timeline-icon">
                      {isCompleted && !isCurrent ? (
                        <FaCheckCircle />
                      ) : (
                        step.icon
                      )}
                    </div>

                    <div className="timeline-content">
                      <h3>{step.name}</h3>

                      <p>
                        {isCurrent
                          ? "Current Status"
                          : step.description}
                      </p>
                    </div>

                    {index < statusSteps.length - 1 && (
                      <div
                        className={`timeline-line ${
                          currentStatusIndex > index
                            ? "active"
                            : ""
                        }`}
                      />
                    )}
                  </div>
                );
              })}

            </div>
          )}
        </div>

        {/* MAIN CONTENT GRID */}

        <div className="order-details-grid">

          {/* LEFT SIDE */}

          <div className="order-products-section">

            <div className="order-section-heading">
              <div>
                <span className="section-eyebrow">
                  YOUR PURCHASE
                </span>

                <h2>
                  <FaShoppingBag />
                  Ordered Products
                </h2>
              </div>

              <span className="product-count-badge">
                {totalItems} Items
              </span>
            </div>

            {products.length === 0 ? (
              <div className="order-no-products">
                <FaBoxOpen />
                <p>No product details available.</p>
              </div>
            ) : (
              products.map((item, index) => {
                const product = item.product;

                const productPrice = Number(
                  product?.price ?? item.price ?? 0
                );

                const quantity = Number(item.quantity || 0);

                return (
                  <div
                    className="order-product-card"
                    key={
                      item._id ||
                      product?._id ||
                      index
                    }
                  >
                    <div className="order-product-image">
                      {product?.image ? (
                        <img
                          src={product.image}
                          alt={product?.name || "Product"}
                        />
                      ) : (
                        <div className="order-product-placeholder">
                          <FaBoxOpen />
                        </div>
                      )}
                    </div>

                    <div className="order-product-info">
                      <span>
                        {product?.category || "Product"}
                      </span>

                      <h3>
                        {product?.name || "Product Details Unavailable"}
                      </h3>

                      <p>
                        Quantity:
                        <strong>{quantity}</strong>
                      </p>

                      <p>
                        Unit Price:
                        <strong>
                          {formatPrice(productPrice)}
                        </strong>
                      </p>
                    </div>

                    <div className="order-product-total">
                      <span>Subtotal</span>

                      <h3>
                        {formatPrice(productPrice * quantity)}
                      </h3>
                    </div>
                  </div>
                );
              })
            )}

          </div>

          {/* RIGHT SIDE */}

          <div className="order-summary-section">

            {/* ORDER SUMMARY */}

            <div className="details-card">
              <h2>
                <FaCreditCard />
                Order Summary
              </h2>

              <div className="details-row">
                <span>Total Items</span>

                <strong>{totalItems}</strong>
              </div>

              <div className="details-row">
                <span>Payment Method</span>

                <strong>
                  {order.paymentMethod || "Not Available"}
                </strong>
              </div>

              <div className="details-row">
                <span>Payment Status</span>

                <strong
                  className={`payment-status-text ${
                    isPaid ? "paid" : "pending"
                  }`}
                >
                  {paymentStatus}
                </strong>
              </div>

              {order.subtotal !== undefined && (
                <div className="details-row">
                  <span>Subtotal</span>
                  <strong>
                    {formatPrice(order.subtotal)}
                  </strong>
                </div>
              )}

              {order.deliveryCharge !== undefined && (
                <div className="details-row">
                  <span>Delivery</span>
                  <strong>
                    {formatPrice(order.deliveryCharge)}
                  </strong>
                </div>
              )}

              {order.gst !== undefined && (
                <div className="details-row">
                  <span>GST</span>
                  <strong>
                    {formatPrice(order.gst)}
                  </strong>
                </div>
              )}

              {Number(order.discount || 0) > 0 && (
                <div className="details-row">
                  <span>Discount</span>
                  <strong className="discount-value">
                    -{formatPrice(order.discount)}
                  </strong>
                </div>
              )}

              <div className="details-row total-row">
                <span>Total Amount</span>

                <strong>
                  {formatPrice(order.totalAmount)}
                </strong>
              </div>
            </div>

            {/* SHIPPING ADDRESS */}

            <div className="details-card">
              <h2>
                <FaMapMarkerAlt />
                Shipping Address
              </h2>

              <p className="shipping-address">
                {order.shippingAddress || "Address not available"}
              </p>
            </div>

            {/* ORDER INFORMATION */}

            <div className="details-card">
              <h2>
                <FaShieldAlt />
                Order Information
              </h2>

              <div className="details-row">
                <span>
                  <FaCalendarAlt />
                  Order Date
                </span>

                <strong>{orderDate}</strong>
              </div>

              <div className="details-row">
                <span>Order Status</span>

                <strong>{orderStatus}</strong>
              </div>

              <div className="details-row">
                <span>Order ID</span>

                <strong className="details-order-id">
                  {order._id}
                </strong>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default OrderDetails;
