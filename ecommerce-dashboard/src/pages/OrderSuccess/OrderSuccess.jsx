// import { useNavigate } from "react-router-dom";
// import { FaCheckCircle } from "react-icons/fa";
// import "./OrderSuccess.css";

// function OrderSuccess() {

//   const navigate = useNavigate();

//   return (

//     <section className="success-page">

//       <div className="success-card">

//         <FaCheckCircle className="success-icon" />

//         <h1>Order Placed Successfully 🎉</h1>

//         <p>

//           Thank you for shopping with us.

//           <br />

//           Your order has been placed successfully.

//         </p>

//         <h3>
//           Order ID :
//           <span>
//             {" "}
//             #SP{Math.floor(Math.random() * 100000)}
//           </span>
//         </h3>

//         <button
//           onClick={() => navigate("/")}
//         >
//           Continue Shopping
//         </button>

//       </div>

//     </section>

//   );

// }

// export default OrderSuccess;


import { useLocation, useNavigate } from "react-router-dom";
import {
  FaCheckCircle,
  FaBoxOpen,
  FaShoppingBag,
  FaClipboardList,
} from "react-icons/fa";

import "./OrderSuccess.css";

function OrderSuccess() {
  const navigate = useNavigate();
  const location = useLocation();

  const order = location.state?.order || {};

  const orderId =
    order._id ||
    order.id ||
    order.orderId ||
    "Not available";

  const paymentMethod = order.paymentMethod || "Not specified";

  const totalAmount =
    order.totalAmount ?? order.total ?? 0;

  const formatPrice = (price) =>
    Number(price).toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    });

  return (
    <section className="success-page">
      <div className="success-card">

        <div className="success-icon-wrapper">
          <FaCheckCircle className="success-icon" />
        </div>

        <span className="success-eyebrow">
          SHOPSPHERE ORDER CONFIRMATION
        </span>

        <h1>
          Order Placed <span>Successfully!</span>
        </h1>

        <p className="success-message">
          Thank you for shopping with ShopSphere.
          Your order has been received successfully.
        </p>

        <div className="success-order-details">

          <div className="success-detail-row">
            <span>
              <FaClipboardList />
              Order ID
            </span>
            <strong>
              {orderId !== "Not available"
                ? `#${orderId}`
                : orderId}
            </strong>
          </div>

          <div className="success-detail-row">
            <span>
              <FaShoppingBag />
              Payment Method
            </span>
            <strong>{paymentMethod}</strong>
          </div>

          <div className="success-detail-row">
            <span>
              <FaBoxOpen />
              Order Amount
            </span>
            <strong>{formatPrice(totalAmount)}</strong>
          </div>

        </div>

        <div className="success-note">
          <FaCheckCircle />
          <span>
            You can view your order details in My Orders.
          </span>
        </div>

        <div className="success-actions">

          <button
            className="success-primary-btn"
            onClick={() => navigate("/products")}
          >
            <FaShoppingBag />
            Continue Shopping
          </button>

          <button
            className="success-secondary-btn"
            onClick={() => navigate("/orders")}
          >
            View My Orders
          </button>

        </div>

      </div>
    </section>
  );
}

export default OrderSuccess;
