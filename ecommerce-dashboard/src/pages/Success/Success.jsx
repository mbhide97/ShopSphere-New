// import "./Success.css";

// import { Link } from "react-router-dom";

// import {
//   FaCheckCircle,
//   FaShoppingBag,
//   FaClipboardList,
//   FaTruck,
// } from "react-icons/fa";

// function Success() {

//   // Random Order ID
//   const orderId =
//     "ORD" +
//     Math.floor(100000 + Math.random() * 900000);

//   // Delivery Date (5 Days Later)
//   const deliveryDate = new Date();

//   deliveryDate.setDate(
//     deliveryDate.getDate() + 5
//   );

//   const formattedDate =
//     deliveryDate.toLocaleDateString(
//       "en-IN",
//       {
//         day: "numeric",
//         month: "long",
//         year: "numeric",
//       }
//     );

//   return (

//     <section className="success-page">

//       <div className="success-card">

//         {/* Success Icon */}

//         <div className="success-icon">

//           <FaCheckCircle />

//         </div>

//         {/* Heading */}

//         <h1>

//           Order Placed Successfully 🎉

//         </h1>

//         <p>

//           Thank you for shopping with us.

//           Your order has been received successfully.

//         </p>

//         {/* Order Details */}

//         <div className="order-details">

//           <div className="detail-row">

//             <span>

//               Order ID

//             </span>

//             <strong>

//               {orderId}

//             </strong>

//           </div>

//           <div className="detail-row">

//             <span>

//               Estimated Delivery

//             </span>

//             <strong>

//               {formattedDate}

//             </strong>

//           </div>

//           <div className="detail-row">

//             <span>

//               Shipping

//             </span>

//             <strong>

//               <FaTruck />

//               Free Delivery

//             </strong>

//           </div>

//         </div>
//                 {/* ===========================
//               ACTION BUTTONS
//         =========================== */}

//         <div className="success-buttons">

//           <Link
//             to="/products"
//             className="shop-btn"
//           >

//             <FaShoppingBag />

//             Continue Shopping

//           </Link>

//           <Link
//             to="/orders"
//             className="orders-btn"
//           >

//             <FaClipboardList />

//             View My Orders

//           </Link>

//         </div>

//         {/* ===========================
//               INVOICE
//         =========================== */}

//         <button
//           className="invoice-btn"
//           onClick={() =>
//             alert(
//               "Invoice Download Coming Soon..."
//             )
//           }
//         >

//           📄 Download Invoice

//         </button>

//         {/* ===========================
//               THANK YOU
//         =========================== */}

//         <div className="thank-you">

//           <h3>

//             Thank You ❤️

//           </h3>

//           <p>

//             We appreciate your purchase.

//             Your order is now being processed.

//           </p>

//         </div>

//       </div>

//     </section>

//   );

// }

// export default Success;



import { Link, useLocation } from "react-router-dom";

import {
  FaCheckCircle,
  FaShoppingBag,
  FaClipboardList,
  FaTruck,
  FaCreditCard,
} from "react-icons/fa";

import "./Success.css";

function Success() {
  const location = useLocation();

  const order = location.state?.order || {};
  const paymentId = location.state?.paymentId || "";

  const orderId =
    order._id || order.id || order.orderId || "Not Available";

  const paymentMethod = order.paymentMethod || "COD";

  const paymentStatus =
    order.paymentStatus ||
    (paymentMethod === "COD" ? "Pending" : "Paid");

  const totalAmount =
    order.totalAmount ?? order.total ?? 0;

  const deliveryCharge =
    order.deliveryCharge ?? order.delivery ?? 0;

  const formatPrice = (amount) =>
    Number(amount || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    });

  // Estimated delivery: 5 days from today
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 5);

  const formattedDate = deliveryDate.toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  return (
    <section className="success-page">
      <div className="success-card">

        {/* SUCCESS ICON */}

        <div className="success-icon">
          <FaCheckCircle />
        </div>

        {/* HEADING */}

        <h1>Order Placed Successfully!</h1>

        <p>
          Thank you for shopping with ShopSphere.
          Your order has been received successfully.
        </p>

        {/* ORDER DETAILS */}

        <div className="order-details">

          <div className="detail-row">
            <span>Order ID</span>
            <strong>{String(orderId)}</strong>
          </div>

          <div className="detail-row">
            <span>Order Status</span>
            <strong>
              {order.status || "Processing"}
            </strong>
          </div>

          <div className="detail-row">
            <span>Payment Method</span>
            <strong>{paymentMethod}</strong>
          </div>

          <div className="detail-row">
            <span>Payment Status</span>
            <strong
              className={
                paymentStatus.toLowerCase() === "paid"
                  ? "payment-paid"
                  : "payment-pending"
              }
            >
              {paymentStatus}
            </strong>
          </div>

          {paymentId && (
            <div className="detail-row">
              <span>Payment ID</span>
              <strong>{paymentId}</strong>
            </div>
          )}

          <div className="detail-row">
            <span>Total Amount</span>
            <strong>₹{formatPrice(totalAmount)}</strong>
          </div>

          <div className="detail-row">
            <span>Delivery Charges</span>
            <strong>
              {Number(deliveryCharge) === 0
                ? "FREE"
                : `₹${formatPrice(deliveryCharge)}`}
            </strong>
          </div>

          <div className="detail-row">
            <span>Estimated Delivery</span>
            <strong>{formattedDate}</strong>
          </div>

          <div className="detail-row">
            <span>Shipping</span>
            <strong>
              <FaTruck /> Standard Delivery
            </strong>
          </div>

        </div>

        {/* PAYMENT MESSAGE */}

        <div className="payment-message">
          <FaCreditCard />

          <span>
            {paymentMethod === "COD"
              ? "Please keep the payment ready when your order arrives."
              : "Your online payment has been successfully processed."}
          </span>
        </div>

        {/* ACTION BUTTONS */}

        <div className="success-buttons">

          <Link to="/products" className="shop-btn">
            <FaShoppingBag />
            Continue Shopping
          </Link>

          <Link to="/orders" className="orders-btn">
            <FaClipboardList />
            View My Orders
          </Link>

        </div>

        {/* THANK YOU */}

        <div className="thank-you">
          <h3>Thank You ❤️</h3>

          <p>
            We appreciate your purchase.
            Your order is now being processed.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Success;
