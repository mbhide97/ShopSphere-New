// // import "./OTPVerification.css";

// // import { useState, useRef } from "react";
// // import { useLocation, useNavigate } from "react-router-dom";

// // import {
// //   FaShieldAlt,
// //   FaArrowLeft,
// // } from "react-icons/fa";

// // function OTPVerification() {

// //   const navigate = useNavigate();

// //   const location = useLocation();

// //   const email = location.state?.email || "";

// //   const [otp, setOtp] = useState(["", "", "", "", "", ""]);

// //   const [loading, setLoading] = useState(false);

// //   const [error, setError] = useState("");

// //   const inputRefs = useRef([]);

// //   /* ==========================
// //       OTP INPUT
// //   ========================== */

// //   const handleChange = (value, index) => {

// //     if (!/^\d?$/.test(value)) return;

// //     const newOtp = [...otp];

// //     newOtp[index] = value;

// //     setOtp(newOtp);

// //     if (value && index < 5) {

// //       inputRefs.current[index + 1].focus();

// //     }

// //   };

// //   /* ==========================
// //       BACKSPACE
// //   ========================== */

// //   const handleKeyDown = (e, index) => {

// //     if (

// //       e.key === "Backspace" &&

// //       !otp[index] &&

// //       index > 0

// //     ) {

// //       inputRefs.current[index - 1].focus();

// //     }

// //   };

// //   /* ==========================
// //       VERIFY OTP
// //   ========================== */

// //   const verifyOTP = () => {

// //     setError("");

// //     const enteredOtp = otp.join("");

// //     if (enteredOtp.length !== 6) {

// //       setError("Please Enter 6 Digit OTP");

// //       return;

// //     }

// //     setLoading(true);

// //     setTimeout(() => {

// //       setLoading(false);

// //       navigate("/reset-password");

// //     }, 1500);

// //   };

// //   return (

// //     <section className="otp-page">

// //       <div className="otp-card">

// //         <FaShieldAlt className="otp-icon" />

// //         <h1>OTP Verification</h1>

// //         <p>

// //           Enter the 6-digit OTP sent to

// //           <br />

// //           <strong>{email}</strong>

// //         </p>
// //                 {/* ==========================
// //               OTP BOXES
// //         ========================== */}

// //         <div className="otp-inputs">

// //           {otp.map((digit, index) => (

// //             <input

// //               key={index}

// //               type="text"

// //               maxLength="1"

// //               value={digit}

// //               ref={(el) =>
// //                 (inputRefs.current[index] = el)
// //               }

// //               onChange={(e) =>
// //                 handleChange(
// //                   e.target.value,
// //                   index
// //                 )
// //               }

// //               onKeyDown={(e) =>
// //                 handleKeyDown(e, index)
// //               }

// //             />

// //           ))}

// //         </div>

// //         {/* ==========================
// //               ERROR
// //         ========================== */}

// //         {error && (

// //           <p className="otp-error">

// //             {error}

// //           </p>

// //         )}

// //         {/* ==========================
// //               VERIFY BUTTON
// //         ========================== */}

// //         <button

// //           className="verify-btn"

// //           onClick={verifyOTP}

// //           disabled={loading}

// //         >

// //           {loading

// //             ? "Verifying..."

// //             : "Verify OTP"}

// //         </button>

// //         {/* ==========================
// //               RESEND OTP
// //         ========================== */}

// //         <div className="resend-box">

// //           <p>

// //             Didn't receive OTP?

// //           </p>

// //           <button

// //             type="button"

// //             className="resend-btn"

// //             onClick={() => {

// //               alert("OTP Sent Again ✅");

// //             }}

// //           >

// //             Resend OTP

// //           </button>

// //         </div>

// //         {/* ==========================
// //               BACK BUTTON
// //         ========================== */}

// //         <button

// //           className="back-btn"

// //           onClick={() => navigate("/forgot-password")}

// //         >

// //           <FaArrowLeft />

// //           Back

// //         </button>
// //               </div>

// //     </section>

// //   );

// // }

// // export default OTPVerification;


// import "./OTPVerification.css";

// import { useState, useRef } from "react";
// import { useLocation, useNavigate } from "react-router-dom";

// import {
//   FaShieldAlt,
//   FaArrowLeft,
//   FaCheckCircle,
// } from "react-icons/fa";

// import API from "../../api/axios";

// function OTPVerification() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const email = location.state?.email || "";

//   const [otp, setOtp] = useState(["", "", "", "", "", ""]);
//   const [loading, setLoading] = useState(false);
//   const [resending, setResending] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   const inputRefs = useRef([]);

//   // Redirect if email is missing
//   if (!email) {
//     return (
//       <section className="otp-page">
//         <div className="otp-card">
//           <FaShieldAlt className="otp-icon" />

//           <h1>Verification Required</h1>

//           <p>Please enter your email address first.</p>

//           <button
//             className="back-btn"
//             onClick={() => navigate("/forgot-password")}
//           >
//             <FaArrowLeft />
//             Back to Forgot Password
//           </button>
//         </div>
//       </section>
//     );
//   }

//   // OTP input handler
//   const handleChange = (value, index) => {
//     if (!/^\d*$/.test(value)) return;

//     setError("");
//     setSuccess("");

//     // Support pasting the complete OTP
//     if (value.length > 1) {
//       const digits = value.slice(0, 6).split("");
//       const newOtp = ["", "", "", "", "", ""];

//       digits.forEach((digit, i) => {
//         newOtp[i] = digit;
//       });

//       setOtp(newOtp);

//       const nextIndex = Math.min(digits.length, 5);
//       inputRefs.current[nextIndex]?.focus();

//       return;
//     }

//     const newOtp = [...otp];
//     newOtp[index] = value;

//     setOtp(newOtp);

//     if (value && index < 5) {
//       inputRefs.current[index + 1]?.focus();
//     }
//   };

//   // Backspace and arrow navigation
//   const handleKeyDown = (e, index) => {
//     if (
//       e.key === "Backspace" &&
//       !otp[index] &&
//       index > 0
//     ) {
//       inputRefs.current[index - 1]?.focus();
//     }

//     if (
//       e.key === "ArrowLeft" &&
//       index > 0
//     ) {
//       inputRefs.current[index - 1]?.focus();
//     }

//     if (
//       e.key === "ArrowRight" &&
//       index < 5
//     ) {
//       inputRefs.current[index + 1]?.focus();
//     }
//   };

//   // Verify OTP
//   const verifyOTP = async (e) => {
//     e.preventDefault();

//     setError("");
//     setSuccess("");

//     const enteredOtp = otp.join("");

//     if (enteredOtp.length !== 6) {
//       setError("Please enter the complete 6-digit OTP.");
//       return;
//     }

//     try {
//       setLoading(true);

//       // Backend endpoint must match your server route.
//       const response = await API.post("/auth/verify-otp", {
//         email,
//         otp: enteredOtp,
//       });

//       if (response.data?.success === false) {
//         throw new Error(
//           response.data.message || "Invalid OTP."
//         );
//       }

//       navigate("/reset-password", {
//         state: {
//           email,
//           otp: enteredOtp,
//           resetToken: response.data?.resetToken || "",
//         },
//       });

//     } catch (err) {
//       setError(
//         err.response?.data?.message ||
//         err.message ||
//         "OTP verification failed. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Resend OTP
//   const resendOTP = async () => {
//     setError("");
//     setSuccess("");

//     try {
//       setResending(true);

//       const response = await API.post("/auth/forgot-password", {
//         email,
//       });

//       if (response.data?.success === false) {
//         throw new Error(
//           response.data.message || "Unable to resend OTP."
//         );
//       }

//       setOtp(["", "", "", "", "", ""]);
//       inputRefs.current[0]?.focus();

//       setSuccess("A new OTP request has been sent.");

//     } catch (err) {
//       setError(
//         err.response?.data?.message ||
//         err.message ||
//         "Unable to resend OTP. Please try again."
//       );
//     } finally {
//       setResending(false);
//     }
//   };

//   return (
//     <section className="otp-page">

//       <div className="otp-card">

//         <div className="otp-icon-wrapper">
//           <FaShieldAlt className="otp-icon" />
//         </div>

//         <span className="otp-eyebrow">
//           ACCOUNT SECURITY
//         </span>

//         <h1>OTP Verification</h1>

//         <p className="otp-description">
//           Enter the 6-digit verification code sent to
//           <br />
//           <strong>{email}</strong>
//         </p>

//         <form onSubmit={verifyOTP}>

//           <div className="otp-inputs">
//             {otp.map((digit, index) => (
//               <input
//                 key={index}
//                 type="text"
//                 inputMode="numeric"
//                 autoComplete="one-time-code"
//                 maxLength={6}
//                 value={digit}
//                 ref={(el) => {
//                   inputRefs.current[index] = el;
//                 }}
//                 onChange={(e) =>
//                   handleChange(e.target.value, index)
//                 }
//                 onKeyDown={(e) =>
//                   handleKeyDown(e, index)
//                 }
//                 aria-label={`OTP digit ${index + 1}`}
//               />
//             ))}
//           </div>

//           {error && (
//             <p className="otp-error" role="alert">
//               {error}
//             </p>
//           )}

//           {success && (
//             <p className="otp-success" role="status">
//               <FaCheckCircle />
//               {success}
//             </p>
//           )}

//           <button
//             type="submit"
//             className="verify-btn"
//             disabled={loading}
//           >
//             {loading ? "Verifying..." : "Verify OTP"}
//           </button>

//         </form>

//         <div className="resend-box">
//           <p>Didn't receive OTP?</p>

//           <button
//             type="button"
//             className="resend-btn"
//             onClick={resendOTP}
//             disabled={resending}
//           >
//             {resending ? "Sending..." : "Resend OTP"}
//           </button>
//         </div>

//         <button
//           type="button"
//           className="back-btn"
//           onClick={() => navigate("/forgot-password")}
//         >
//           <FaArrowLeft />
//           Back
//         </button>

//       </div>
//     </section>
//   );
// }

// export default OTPVerification;


import "./OTPVerification.css";

import { useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  FaShieldAlt,
  FaArrowLeft,
  FaCheckCircle,
} from "react-icons/fa";

import API from "../../api/axios";

function OTPVerification() {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "";

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const inputRefs = useRef([]);

  if (!email) {
    return (
      <section className="otp-page">
        <div className="otp-card">
          <FaShieldAlt className="otp-icon" />
          <h1>Verification Required</h1>
          <p>Please enter your email address first.</p>

          <button
            className="back-btn"
            onClick={() => navigate("/forgot-password")}
          >
            <FaArrowLeft />
            Back to Forgot Password
          </button>
        </div>
      </section>
    );
  }

  // OTP input handler
  const handleChange = (value, index) => {
    if (!/^\d*$/.test(value)) return;

    setError("");
    setSuccess("");

    const digits = value.slice(0, 6).split("");

    if (digits.length > 1) {
      const newOtp = [...otp];

      digits.forEach((digit, i) => {
        if (i < 6) newOtp[i] = digit;
      });

      setOtp(newOtp);

      inputRefs.current[
        Math.min(digits.length, 5)
      ]?.focus();

      return;
    }

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);

    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Keyboard navigation
  const handleKeyDown = (e, index) => {
    if (
      e.key === "Backspace" &&
      !otp[index] &&
      index > 0
    ) {
      inputRefs.current[index - 1]?.focus();
    }

    if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Verify OTP
  const verifyOTP = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const enteredOtp = otp.join("");

    if (enteredOtp.length !== 6) {
      setError("Please enter the complete 6-digit OTP.");
      return;
    }

    try {
      setLoading(true);

      const response = await API.post("/auth/verify-otp", {
        email,
        otp: enteredOtp,
      });

      const resetToken = response.data?.resetToken;

      if (!response.data?.success || !resetToken) {
        setError(
          response.data?.message || "OTP verification failed."
        );
        return;
      }

      navigate("/reset-password", {
        replace: true,
        state: {
          email,
          resetToken,
        },
      });
    } catch (err) {
      console.error("OTP Verification Error:", err);

      setError(
        err.response?.data?.message ||
        "OTP verification failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Resend OTP
  const resendOTP = async () => {
    setError("");
    setSuccess("");

    try {
      setResending(true);

      const response = await API.post("/auth/forgot-password", {
        email,
      });

      if (!response.data?.success) {
        setError(
          response.data?.message || "Unable to resend OTP."
        );
        return;
      }

      setOtp(["", "", "", "", "", ""]);
      inputRefs.current[0]?.focus();

      setSuccess("If your account exists, a new OTP has been sent.");
    } catch (err) {
      console.error("Resend OTP Error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to resend OTP. Please try again."
      );
    } finally {
      setResending(false);
    }
  };

  return (
    <section className="otp-page">
      <div className="otp-card">

        <div className="otp-icon-wrapper">
          <FaShieldAlt className="otp-icon" />
        </div>

        <span className="otp-eyebrow">
          ACCOUNT SECURITY
        </span>

        <h1>OTP Verification</h1>

        <p className="otp-description">
          Enter the 6-digit verification code sent to
          <br />
          <strong>{email}</strong>
        </p>

        <form onSubmit={verifyOTP}>
          <div className="otp-inputs">
            {otp.map((digit, index) => (
              <input
                key={index}
                type="text"
                inputMode="numeric"
                autoComplete={
                  index === 0 ? "one-time-code" : "off"
                }
                maxLength={6}
                value={digit}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                onChange={(e) =>
                  handleChange(e.target.value, index)
                }
                onKeyDown={(e) =>
                  handleKeyDown(e, index)
                }
                aria-label={`OTP digit ${index + 1}`}
                required
              />
            ))}
          </div>

          {error && (
            <p className="otp-error" role="alert">
              {error}
            </p>
          )}

          {success && (
            <p className="otp-success" role="status">
              <FaCheckCircle />
              {success}
            </p>
          )}

          <button
            type="submit"
            className="verify-btn"
            disabled={loading || resending}
          >
            {loading ? "Verifying..." : "Verify OTP"}
          </button>
        </form>

        <div className="resend-box">
          <p>Didn't receive OTP?</p>

          <button
            type="button"
            className="resend-btn"
            onClick={resendOTP}
            disabled={resending || loading}
          >
            {resending ? "Sending..." : "Resend OTP"}
          </button>
        </div>

        <button
          type="button"
          className="back-btn"
          onClick={() => navigate("/forgot-password")}
        >
          <FaArrowLeft />
          Back
        </button>

      </div>
    </section>
  );
}

export default OTPVerification;
