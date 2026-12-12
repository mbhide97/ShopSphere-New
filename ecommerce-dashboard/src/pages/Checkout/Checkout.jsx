// import { useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import {
//   FaCreditCard,
//   FaMoneyBillWave,
// } from "react-icons/fa";

// import API from "../../services/api";

// import "./Checkout.css";

// function Checkout() {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const {
//     cart = [],
//     subtotal = 0,
//     delivery = 0,
//     gst = 0,
//     total = 0,
//   } = location.state || {};

//   const [paymentMethod, setPaymentMethod] =
//     useState("cod");

//   const [customerName, setCustomerName] =
//     useState("");

//   const [customerEmail, setCustomerEmail] =
//     useState("");

//   const [customerPhone, setCustomerPhone] =
//     useState("");

//   const [shippingAddress, setShippingAddress] =
//     useState("");

//   const [loading, setLoading] =
//     useState(false);

//   // ==========================================
//   // RAZORPAY PAYMENT
//   // ==========================================

//   const openRazorpay = async () => {
//     try {
//       setLoading(true);

//       // STEP 1: CREATE RAZORPAY ORDER
//       const response = await API.post(
//         "/orders/razorpay",
//         {
//           amount: Number(total),
//         }
//       );

//       console.log(
//         "Razorpay Order:",
//         response.data
//       );

//       const razorpayOrder =
//         response.data.order;

//       if (!razorpayOrder) {
//         alert(
//           "Razorpay order could not be created."
//         );

//         setLoading(false);
//         return;
//       }

//       // ======================================
//       // RAZORPAY OPTIONS
//       // ======================================

//       const options = {
//         // IMPORTANT:
//         // Replace this with your actual
//         // Razorpay TEST Key ID
//         key: "rzp_test_U9dE5QVOuo9838",

//         amount: razorpayOrder.amount,

//         currency: razorpayOrder.currency,

//         name: "ShopSphere",

//         description:
//           "ShopSphere Order Payment",

//         order_id: razorpayOrder.id,

//         prefill: {
//           name: customerName,
//           email: customerEmail,
//           contact: customerPhone,
//         },

//         theme: {
//           color: "#111827",
//         },

//         // ====================================
//         // PAYMENT SUCCESS
//         // ====================================

//         handler: async function (
//           paymentResponse
//         ) {
//           try {
//             console.log(
//               "Payment Response:",
//               paymentResponse
//             );

//             // ==================================
//             // STEP 2: VERIFY PAYMENT
//             // ==================================

//             const verifyResponse =
//               await API.post(
//                 "/orders/verify-payment",
//                 {
//                   razorpay_order_id:
//                     paymentResponse.razorpay_order_id,

//                   razorpay_payment_id:
//                     paymentResponse.razorpay_payment_id,

//                   razorpay_signature:
//                     paymentResponse.razorpay_signature,
//                 }
//               );

//             console.log(
//               "Payment Verification:",
//               verifyResponse.data
//             );

//             if (
//               !verifyResponse.data.success
//             ) {
//               alert(
//                 "Payment verification failed."
//               );

//               setLoading(false);
//               return;
//             }

//             // ==================================
//             // STEP 3: CREATE ORDER
//             // ==================================

//             const orderResponse =
//               await API.post(
//                 "/orders",
//                 {
//                   customerName,

//                   customerEmail,

//                   customerPhone,

//                   shippingAddress,

//                   paymentMethod:
//                     "Razorpay",

//                   subtotal:
//                     Number(subtotal),

//                   deliveryCharge:
//                     Number(delivery),

//                   gst:
//                     Number(gst),

//                   discount: 0,

//                   totalAmount:
//                     Number(total),

//                   razorpayOrderId:
//                     paymentResponse.razorpay_order_id,

//                   razorpayPaymentId:
//                     paymentResponse.razorpay_payment_id,

//                   paymentStatus: "Paid",
//                 }
//               );

//             console.log(
//               "Order Created:",
//               orderResponse.data
//             );

//             // ==================================
//             // STEP 4: ORDER SUCCESS
//             // ==================================

//             if (
//               orderResponse.data.success
//             ) {
//               alert(
//                 "Payment Successful & Order Placed 🎉"
//               );

//               navigate("/success", {
//                 state: {
//                   order:
//                     orderResponse.data.order,

//                   paymentId:
//                     paymentResponse.razorpay_payment_id,
//                 },
//               });
//             }
//           } catch (error) {
//             console.error(
//               "Payment Verification / Order Error:",
//               error
//             );

//             alert(
//               error.response?.data?.message ||
//                 "Payment verification failed."
//             );
//           } finally {
//             setLoading(false);
//           }
//         },

//         // ====================================
//         // RAZORPAY WINDOW CLOSED
//         // ====================================

//         modal: {
//           ondismiss: function () {
//             console.log(
//               "Razorpay payment window closed"
//             );

//             setLoading(false);
//           },
//         },
//       };

//       // ======================================
//       // CHECK RAZORPAY SDK
//       // ======================================

//       if (!window.Razorpay) {
//         alert(
//           "Razorpay SDK not loaded. Please refresh the page."
//         );

//         setLoading(false);
//         return;
//       }

//       // ======================================
//       // OPEN RAZORPAY
//       // ======================================

//       const razorpay =
//         new window.Razorpay(options);

//       // ======================================
//       // PAYMENT FAILED
//       // ======================================

//       razorpay.on(
//         "payment.failed",
//         function (response) {
//           console.error(
//             "Payment Failed:",
//             response
//           );

//           alert(
//             response.error?.description ||
//               "Payment Failed"
//           );

//           setLoading(false);
//         }
//       );

//       razorpay.open();
//     } catch (error) {
//       console.error(
//         "Razorpay Error:",
//         error
//       );

//       alert(
//         error.response?.data?.message ||
//           "Unable to start Razorpay payment."
//       );

//       setLoading(false);
//     }
//   };

//   // ==========================================
//   // PLACE ORDER
//   // ==========================================

//   const placeOrder = async () => {
//     // NAME
//     if (!customerName.trim()) {
//       alert("Please enter your name");
//       return;
//     }

//     // EMAIL
//     if (!customerEmail.trim()) {
//       alert("Please enter your email");
//       return;
//     }

//     // PHONE
//     if (!customerPhone.trim()) {
//       alert("Please enter your phone number");
//       return;
//     }

//     // ADDRESS
//     if (!shippingAddress.trim()) {
//       alert(
//         "Please enter your shipping address"
//       );
//       return;
//     }

//     // ONLINE PAYMENT
//     if (paymentMethod === "online") {
//       await openRazorpay();
//       return;
//     }

//     // ========================================
//     // COD ORDER
//     // ========================================

//     try {
//       setLoading(true);

//       const response = await API.post(
//         "/orders",
//         {
//           customerName,

//           customerEmail,

//           customerPhone,

//           shippingAddress,

//           paymentMethod: "COD",

//           subtotal:
//             Number(subtotal),

//           deliveryCharge:
//             Number(delivery),

//           gst:
//             Number(gst),

//           discount: 0,

//           totalAmount:
//             Number(total),

//           paymentStatus: "Pending",
//         }
//       );

//       console.log(
//         "COD Order Response:",
//         response.data
//       );

//       if (response.data.success) {
//         alert(
//           "Order Placed Successfully 🎉"
//         );

//         navigate("/success", {
//           state: {
//             order:
//               response.data.order,
//           },
//         });
//       }
//     } catch (error) {
//       console.error(
//         "COD Order Error:",
//         error
//       );

//       alert(
//         error.response?.data?.message ||
//           "Failed to place order"
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ==========================================
//   // UI
//   // ==========================================

//   return (
//     <div className="checkout-page">

//       <h1 className="checkout-title">
//         Checkout
//       </h1>

//       <div className="checkout-container">

//         {/* LEFT SIDE */}

//         <div className="checkout-left">

//           {/* CUSTOMER DETAILS */}

//           <div className="checkout-card">

//             <h2>
//               Customer Details
//             </h2>

//             <div className="form-group">

//               <label>
//                 Full Name
//               </label>

//               <input
//                 type="text"
//                 placeholder="Enter your full name"
//                 value={customerName}
//                 onChange={(e) =>
//                   setCustomerName(
//                     e.target.value
//                   )
//                 }
//               />

//             </div>

//             <div className="form-group">

//               <label>
//                 Email
//               </label>

//               <input
//                 type="email"
//                 placeholder="Enter your email"
//                 value={customerEmail}
//                 onChange={(e) =>
//                   setCustomerEmail(
//                     e.target.value
//                   )
//                 }
//               />

//             </div>

//             <div className="form-group">

//               <label>
//                 Phone Number
//               </label>

//               <input
//                 type="tel"
//                 placeholder="Enter your phone number"
//                 value={customerPhone}
//                 onChange={(e) =>
//                   setCustomerPhone(
//                     e.target.value
//                   )
//                 }
//               />

//             </div>

//             <div className="form-group">

//               <label>
//                 Shipping Address
//               </label>

//               <textarea
//                 rows="4"
//                 placeholder="Enter your complete address"
//                 value={shippingAddress}
//                 onChange={(e) =>
//                   setShippingAddress(
//                     e.target.value
//                   )
//                 }
//               />

//             </div>

//           </div>

//           {/* PAYMENT METHOD */}

//           <div className="checkout-card">

//             <h2>
//               Payment Method
//             </h2>

//             {/* COD */}

//             <div
//               className={`payment-option ${
//                 paymentMethod === "cod"
//                   ? "active"
//                   : ""
//               }`}
//               onClick={() =>
//                 setPaymentMethod("cod")
//               }
//             >

//               <div className="payment-icon">
//                 <FaMoneyBillWave />
//               </div>

//               <div>

//                 <h3>
//                   Cash On Delivery
//                 </h3>

//                 <p>
//                   Pay when your order arrives
//                 </p>

//               </div>

//               <input
//                 type="radio"
//                 checked={
//                   paymentMethod === "cod"
//                 }
//                 onChange={() =>
//                   setPaymentMethod("cod")
//                 }
//               />

//             </div>

//             {/* RAZORPAY */}

//             <div
//               className={`payment-option ${
//                 paymentMethod === "online"
//                   ? "active"
//                   : ""
//               }`}
//               onClick={() =>
//                 setPaymentMethod("online")
//               }
//             >

//               <div className="payment-icon">
//                 <FaCreditCard />
//               </div>

//               <div>

//                 <h3>
//                   Online Payment
//                 </h3>

//                 <p>
//                   Pay securely using Razorpay
//                 </p>

//               </div>

//               <input
//                 type="radio"
//                 checked={
//                   paymentMethod === "online"
//                 }
//                 onChange={() =>
//                   setPaymentMethod("online")
//                 }
//               />

//             </div>

//           </div>

//         </div>

//         {/* RIGHT SIDE */}

//         <div className="checkout-right">

//           <div className="checkout-summary">

//             <h2>
//               Order Summary
//             </h2>

//             <div className="summary-row">

//               <span>
//                 Items
//               </span>

//               <span>
//                 {cart.reduce(
//                   (
//                     totalItems,
//                     item
//                   ) =>
//                     totalItems +
//                     Number(
//                       item.quantity || 0
//                     ),
//                   0
//                 )}
//               </span>

//             </div>

//             <div className="summary-row">

//               <span>
//                 Subtotal
//               </span>

//               <span>
//                 ₹{subtotal}
//               </span>

//             </div>

//             <div className="summary-row">

//               <span>
//                 Delivery
//               </span>

//               <span>
//                 {delivery === 0
//                   ? "FREE"
//                   : `₹${delivery}`}
//               </span>

//             </div>

//             <div className="summary-row">

//               <span>
//                 GST
//               </span>

//               <span>
//                 ₹{gst}
//               </span>

//             </div>

//             <hr />

//             <div className="summary-total">

//               <span>
//                 Total
//               </span>

//               <h3>
//                 ₹{total}
//               </h3>

//             </div>

//             {/* PLACE ORDER */}

//             <button
//               className="place-order-btn"
//               onClick={placeOrder}
//               disabled={loading}
//             >
//               {loading
//                 ? "Processing..."
//                 : paymentMethod === "online"
//                 ? "Pay With Razorpay"
//                 : "Place Order"}
//             </button>

//             {/* BACK TO CART */}

//             <button
//               className="back-cart-btn"
//               onClick={() =>
//                 navigate("/cart")
//               }
//               disabled={loading}
//             >
//               Back To Cart
//             </button>

//             <div className="secure-checkout">
//               🔒 Secure & Safe Checkout
//             </div>

//           </div>

//         </div>

//       </div>

//     </div>
//   );
// }

// export default Checkout;


import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  FaCreditCard,
  FaMoneyBillWave,
} from "react-icons/fa";

import API from "../../services/api";
import "./Checkout.css";

function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    cart = [],
    subtotal = 0,
    delivery = 0,
    gst = 0,
    total = 0,
  } = location.state || {};

  const [paymentMethod, setPaymentMethod] = useState("cod");

  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");

  const [loading, setLoading] = useState(false);

  const formatPrice = (amount) =>
    Number(amount || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    });

  // ==========================================
  // RAZORPAY PAYMENT
  // ==========================================

  const openRazorpay = async () => {
    try {
      setLoading(true);

      const response = await API.post("/orders/razorpay", {
        amount: Number(total),
      });

      if (!response.data.success || !response.data.order) {
        throw new Error("Razorpay order creation failed.");
      }

      // IMPORTANT: Backend sends Razorpay order inside response.data.order
      const razorpayOrder = response.data.order;

      const {
        id,
        amount,
        currency,
      } = razorpayOrder;

      if (!id) {
        throw new Error("Razorpay Order ID is missing.");
      }

      const options = {
        key: "rzp_test_U9dE5QVOuo9838",
        amount,
        currency,
        name: "ShopSphere",
        description: "Order Payment",
        order_id: id,

        prefill: {
          name: customerName,
          email,
          contact: phone,
        },

        theme: {
          color: "#8B5CF6",
        },

        handler: async function (paymentResponse) {
          try {
            // Never log or expose the actual payment signature.
            console.log("Razorpay response fields:", {
              orderIdPresent: Boolean(
                paymentResponse?.razorpay_order_id
              ),
              paymentIdPresent: Boolean(
                paymentResponse?.razorpay_payment_id
              ),
              signaturePresent: Boolean(
                paymentResponse?.razorpay_signature
              ),
            });

            if (
              !paymentResponse?.razorpay_order_id ||
              !paymentResponse?.razorpay_payment_id ||
              !paymentResponse?.razorpay_signature
            ) {
              throw new Error(
                "Razorpay did not return all verification details."
              );
            }

            const verifyResponse = await API.post(
              "/orders/verify-payment",
              {
                razorpay_order_id:
                  paymentResponse.razorpay_order_id,

                razorpay_payment_id:
                  paymentResponse.razorpay_payment_id,

                razorpay_signature:
                  paymentResponse.razorpay_signature,
              }
            );

            if (!verifyResponse.data.success) {
              throw new Error(
                verifyResponse.data.message ||
                  "Payment verification failed."
              );
            }

            // ==========================================
            // CREATE ORDER AFTER PAYMENT VERIFICATION
            // ==========================================

            const orderResponse = await API.post("/orders", {
              customerName,

              customerEmail: email,
              customerPhone: phone,

              shippingAddress,

              items: cart,

              paymentMethod: "Razorpay",

              subtotal: Number(subtotal),
              deliveryCharge: Number(delivery),
              gst: Number(gst),
              discount: 0,

              totalAmount: Number(total),

              razorpayOrderId:
                paymentResponse.razorpay_order_id,

              razorpayPaymentId:
                paymentResponse.razorpay_payment_id,

              paymentStatus: "Paid",
            });

            if (orderResponse.data.success) {
              alert("Payment Successful! Order Placed.");

              navigate("/success", {
                state: {
                  order: orderResponse.data.order,
                  paymentId:
                    paymentResponse.razorpay_payment_id,
                },
              });
            } else {
              throw new Error(
                orderResponse.data.message ||
                  "Order creation failed after payment."
              );
            }
          } catch (error) {
            console.error(
              "Payment verification/order error:",
              error.response?.data || error.message
            );

            alert(
              error.response?.data?.message ||
                error.message ||
                "Payment processing failed. Please contact support."
            );
          } finally {
            setLoading(false);
          }
        },

        modal: {
          ondismiss: function () {
            setLoading(false);
          },
        },
      };

      if (!window.Razorpay) {
        throw new Error("Razorpay SDK is not loaded.");
      }

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", function (response) {
        console.error(
          "Payment failed:",
          response.error?.description
        );

        alert(
          response.error?.description ||
            "Payment failed. Please try again."
        );

        setLoading(false);
      });

      razorpay.open();
    } catch (error) {
      console.error(
        "Razorpay Error:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
          error.message ||
          "Unable to initiate payment."
      );

      setLoading(false);
    }
  };

  // ==========================================
  // PLACE ORDER
  // ==========================================

  const placeOrder = async () => {
    if (
      !customerName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !shippingAddress.trim()
    ) {
      alert("Please fill all required details.");
      return;
    }

    if (paymentMethod === "online") {
      await openRazorpay();
      return;
    }

    try {
      setLoading(true);

      const response = await API.post("/orders", {
        customerName,

        customerEmail: email,
        customerPhone: phone,

        shippingAddress,

        items: cart,

        paymentMethod: "COD",

        subtotal: Number(subtotal),
        deliveryCharge: Number(delivery),
        gst: Number(gst),
        discount: 0,

        totalAmount: Number(total),

        paymentStatus: "Pending",
      });

      if (response.data.success) {
        alert("Order Placed Successfully!");

        navigate("/success", {
          state: {
            order: response.data.order,
          },
        });
      } else {
        alert(
          response.data.message ||
            "Order placement failed."
        );
      }
    } catch (error) {
      console.error(
        "Order Error:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
          "Unable to place order. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // JSX
  // ==========================================

  return (
    <div className="checkout-page">
      <h1 className="checkout-title">Secure Checkout</h1>

      <div className="checkout-container">
        <div className="checkout-left">
          <div className="checkout-card">
            <h2>Customer Details</h2>

            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={customerName}
                onChange={(e) =>
                  setCustomerName(e.target.value)
                }
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                placeholder="Enter your phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Shipping Address</label>
              <textarea
                placeholder="Enter your complete shipping address"
                value={shippingAddress}
                onChange={(e) =>
                  setShippingAddress(e.target.value)
                }
              />
            </div>
          </div>

          <div className="checkout-card">
            <h2>Payment Method</h2>

            <label
              className={`payment-option ${
                paymentMethod === "cod" ? "active" : ""
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value="cod"
                checked={paymentMethod === "cod"}
                onChange={() => setPaymentMethod("cod")}
              />

              <span className="payment-icon">
                <FaMoneyBillWave />
              </span>

              <span>
                <strong>Cash on Delivery</strong>
                <small>Pay when your order arrives</small>
              </span>
            </label>

            <label
              className={`payment-option ${
                paymentMethod === "online" ? "active" : ""
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value="online"
                checked={paymentMethod === "online"}
                onChange={() => setPaymentMethod("online")}
              />

              <span className="payment-icon">
                <FaCreditCard />
              </span>

              <span>
                <strong>Online Payment</strong>
                <small>Pay securely using Razorpay</small>
              </span>
            </label>
          </div>
        </div>

        <div className="checkout-right">
          <div className="checkout-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{formatPrice(subtotal)}</span>
            </div>

            <div className="summary-row">
              <span>Delivery Charges</span>
              <span>
                {Number(delivery) === 0
                  ? "FREE"
                  : `₹${formatPrice(delivery)}`}
              </span>
            </div>

            <div className="summary-row">
              <span>GST</span>
              <span>₹{formatPrice(gst)}</span>
            </div>

            <div className="summary-row summary-total">
              <strong>Total Amount</strong>
              <strong>₹{formatPrice(total)}</strong>
            </div>

            <button
              className="place-order-btn"
              onClick={placeOrder}
              disabled={loading}
            >
              {loading
                ? "Processing..."
                : paymentMethod === "online"
                ? "Pay Now"
                : "Place Order"}
            </button>

            <button
              className="back-cart-btn"
              onClick={() => navigate("/cart")}
              disabled={loading}
            >
              Back to Cart
            </button>

            <div className="secure-checkout">
              <span>🔒</span>
              Secure Checkout — Your information is protected.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
