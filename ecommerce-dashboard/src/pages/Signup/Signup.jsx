 

// // import { useState } from "react";
// // import { Link, useNavigate } from "react-router-dom";

// // import {
// //   FaUser,
// //   FaEnvelope,
// //   FaPhone,
// //   FaLock,
// //   FaEye,
// //   FaEyeSlash,
// // } from "react-icons/fa";

// // import API from "../../api/axios";
// // import "./Signup.css";

// // function Signup() {
// //   const navigate = useNavigate();

// //   const [showPassword, setShowPassword] = useState(false);
// //   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

// //   const [formData, setFormData] = useState({
// //     name: "",
// //     email: "",
// //     phone: "",
// //     password: "",
// //     confirmPassword: "",
// //   });

// //   const [loading, setLoading] = useState(false);
// //   const [error, setError] = useState("");

// //   const handleChange = (e) => {
// //     setFormData({
// //       ...formData,
// //       [e.target.name]: e.target.value,
// //     });
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setError("");

// //     const {
// //       name,
// //       email,
// //       phone,
// //       password,
// //       confirmPassword,
// //     } = formData;

// //     if (
// //       !name.trim() ||
// //       !email.trim() ||
// //       !phone.trim() ||
// //       !password ||
// //       !confirmPassword
// //     ) {
// //       setError("Please fill all fields");
// //       return;
// //     }

// //     if (password !== confirmPassword) {
// //       setError("Passwords do not match");
// //       return;
// //     }

// //     if (password.length < 6) {
// //       setError("Password must be at least 6 characters");
// //       return;
// //     }

// //     try {
// //       setLoading(true);

// //       // Register user in MongoDB through backend
// //       const response = await API.post("/auth/register", {
// //         name: name.trim(),
// //         email: email.trim().toLowerCase(),
// //         password: password,
// //       });

// //       console.log("Signup Response:", response.data);

// //       if (response.data.success) {
// //         alert("Registration Successful!");

// //         // Clear form
// //         setFormData({
// //           name: "",
// //           email: "",
// //           phone: "",
// //           password: "",
// //           confirmPassword: "",
// //         });

// //         // Go to Login
// //         navigate("/login");
// //       } else {
// //         setError(
// //           response.data.message || "Registration failed"
// //         );
// //       }

// //     } catch (err) {
// //       console.error("Signup Error:", err);

// //       setError(
// //         err.response?.data?.message ||
// //         err.response?.data?.error ||
// //         "Registration failed. Please try again."
// //       );

// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <section className="signup-page">

// //       <div className="signup-card">

// //         {/* LEFT SIDE */}
// //         <div className="signup-left">

// //           <h1>Create Account 🚀</h1>

// //           <p>
// //             Join ShopSphere and enjoy
// //             amazing shopping experience.
// //           </p>

// //         </div>

// //         {/* RIGHT SIDE */}
// //         <div className="signup-right">

// //           <h2>Sign Up</h2>

// //           <form onSubmit={handleSubmit}>

// //             {/* NAME */}
// //             <div className="input-box">
// //               <FaUser />

// //               <input
// //                 type="text"
// //                 name="name"
// //                 placeholder="Full Name"
// //                 value={formData.name}
// //                 onChange={handleChange}
// //                 autoComplete="name"
// //               />
// //             </div>

// //             {/* EMAIL */}
// //             <div className="input-box">
// //               <FaEnvelope />

// //               <input
// //                 type="email"
// //                 name="email"
// //                 placeholder="Email"
// //                 value={formData.email}
// //                 onChange={handleChange}
// //                 autoComplete="email"
// //               />
// //             </div>

// //             {/* PHONE */}
// //             <div className="input-box">
// //               <FaPhone />

// //               <input
// //                 type="tel"
// //                 name="phone"
// //                 placeholder="Mobile Number"
// //                 value={formData.phone}
// //                 onChange={handleChange}
// //               />
// //             </div>

// //             {/* PASSWORD */}
// //             <div className="input-box">
// //               <FaLock />

// //               <input
// //                 type={showPassword ? "text" : "password"}
// //                 name="password"
// //                 placeholder="Password"
// //                 value={formData.password}
// //                 onChange={handleChange}
// //                 autoComplete="new-password"
// //               />

// //               <span
// //                 onClick={() =>
// //                   setShowPassword(!showPassword)
// //                 }
// //                 style={{ cursor: "pointer" }}
// //               >
// //                 {showPassword ? <FaEyeSlash /> : <FaEye />}
// //               </span>
// //             </div>

// //             {/* CONFIRM PASSWORD */}
// //             <div className="input-box">
// //               <FaLock />

// //               <input
// //                 type={
// //                   showConfirmPassword ? "text" : "password"
// //                 }
// //                 name="confirmPassword"
// //                 placeholder="Confirm Password"
// //                 value={formData.confirmPassword}
// //                 onChange={handleChange}
// //                 autoComplete="new-password"
// //               />

// //               <span
// //                 onClick={() =>
// //                   setShowConfirmPassword(!showConfirmPassword)
// //                 }
// //                 style={{ cursor: "pointer" }}
// //               >
// //                 {showConfirmPassword ? (
// //                   <FaEyeSlash />
// //                 ) : (
// //                   <FaEye />
// //                 )}
// //               </span>
// //             </div>

// //             {/* ERROR */}
// //             {error && (
// //               <p className="error" role="alert">
// //                 {error}
// //               </p>
// //             )}

// //             {/* SIGNUP BUTTON */}
// //             <button
// //               className="signup-btn"
// //               type="submit"
// //               disabled={loading}
// //             >
// //               {loading
// //                 ? "Creating Account..."
// //                 : "Create Account"}
// //             </button>

// //           </form>

// //           {/* LOGIN LINK */}
// //           <p className="login-link">
// //             Already have an account?

// //             <Link to="/login">
// //               {" "}Login
// //             </Link>
// //           </p>

// //         </div>

// //       </div>

// //     </section>
// //   );
// // }

// // export default Signup;


// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";

// import {
//   FaUser,
//   FaEnvelope,
//   FaPhone,
//   FaLock,
//   FaEye,
//   FaEyeSlash,
// } from "react-icons/fa";

// import API from "../../api/axios";
// import "./Signup.css";

// function Signup() {
//   const navigate = useNavigate();

//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     const { name, email, phone, password, confirmPassword } = formData;

//     if (
//       !name.trim() ||
//       !email.trim() ||
//       !phone.trim() ||
//       !password ||
//       !confirmPassword
//     ) {
//       setError("Please fill all fields");
//       return;
//     }

//     if (password !== confirmPassword) {
//       setError("Passwords do not match");
//       return;
//     }

//     if (password.length < 6) {
//       setError("Password must be at least 6 characters");
//       return;
//     }

//     try {
//       setLoading(true);

//       const response = await API.post("/auth/register", {
//         name: name.trim(),
//         email: email.trim().toLowerCase(),
//         password,
//       });

//       console.log("Signup Response:", response.data);

//       if (response.data.success) {
//         alert("Registration Successful!");

//         setFormData({
//           name: "",
//           email: "",
//           phone: "",
//           password: "",
//           confirmPassword: "",
//         });

//         navigate("/login");
//       } else {
//         setError(response.data.message || "Registration failed");
//       }
//     } catch (err) {
//       console.error("Signup Error:", err);

//       setError(
//         err.response?.data?.message ||
//         err.response?.data?.error ||
//         "Registration failed. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <section className="signup-page">
//       <div className="signup-card">

//         <div className="signup-left">
//           <h1>Create Account 🚀</h1>
//           <p>
//             Join ShopSphere and enjoy
//             amazing shopping experience.
//           </p>
//         </div>

//         <div className="signup-right">
//           <h2>Sign Up</h2>

//           <form onSubmit={handleSubmit}>
//             <div className="input-box">
//               <FaUser />

//               <input
//                 type="text"
//                 name="name"
//                 placeholder="Full Name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 autoComplete="name"
//               />
//             </div>

//             <div className="input-box">
//               <FaEnvelope />

//               <input
//                 type="email"
//                 name="email"
//                 placeholder="Email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 autoComplete="email"
//               />
//             </div>

//             <div className="input-box">
//               <FaPhone />

//               <input
//                 type="tel"
//                 name="phone"
//                 placeholder="Mobile Number"
//                 value={formData.phone}
//                 onChange={handleChange}
//                 autoComplete="tel"
//               />
//             </div>

//             <div className="input-box">
//               <FaLock />

//               <input
//                 type={showPassword ? "text" : "password"}
//                 name="password"
//                 placeholder="Password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 autoComplete="new-password"
//               />

//               <button
//                 type="button"
//                 className="password-toggle"
//                 onClick={() => setShowPassword(!showPassword)}
//                 aria-label={showPassword ? "Hide password" : "Show password"}
//               >
//                 {showPassword ? <FaEyeSlash /> : <FaEye />}
//               </button>
//             </div>

//             <div className="input-box">
//               <FaLock />

//               <input
//                 type={showConfirmPassword ? "text" : "password"}
//                 name="confirmPassword"
//                 placeholder="Confirm Password"
//                 value={formData.confirmPassword}
//                 onChange={handleChange}
//                 autoComplete="new-password"
//               />

//               <button
//                 type="button"
//                 className="password-toggle"
//                 onClick={() =>
//                   setShowConfirmPassword(!showConfirmPassword)
//                 }
//                 aria-label={
//                   showConfirmPassword
//                     ? "Hide confirm password"
//                     : "Show confirm password"
//                 }
//               >
//                 {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
//               </button>
//             </div>

//             {error && (
//               <p className="error" role="alert">
//                 {error}
//               </p>
//             )}

//             <button
//               className="signup-btn"
//               type="submit"
//               disabled={loading}
//             >
//               {loading ? "Creating Account..." : "Create Account"}
//             </button>
//           </form>

//           <p className="login-link">
//             Already have an account?
//             <Link to="/login"> Login</Link>
//           </p>
//         </div>

//       </div>
//     </section>
//   );
// }

// export default Signup;
 


import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";

import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

import API from "../../api/axios";
import "./Signup.css";

function Signup() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const saveLogin = (data) => {
    if (!data?.token) {
      throw new Error("Authentication token not received.");
    }

    localStorage.setItem("token", data.token);

    if (data.user) {
      localStorage.setItem("user", JSON.stringify(data.user));
    }

    navigate("/");
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    setError("");

    if (!credentialResponse?.credential) {
      setError("Google authentication token not received.");
      return;
    }

    try {
      setLoading(true);

      const response = await API.post("/auth/google", {
        credential: credentialResponse.credential,
      });

      saveLogin(response.data);
    } catch (err) {
      console.error("Google Signup Error:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Google signup failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const { name, email, phone, password, confirmPassword } = formData;

    if (
      !name.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError("Please fill all fields");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      const response = await API.post("/auth/register", {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
      });

      if (response.data.success) {
        alert("Registration Successful!");

        setFormData({
          name: "",
          email: "",
          phone: "",
          password: "",
          confirmPassword: "",
        });

        navigate("/login");
      } else {
        setError(response.data.message || "Registration failed");
      }
    } catch (err) {
      console.error("Signup Error:", err);

      setError(
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="signup-page">
      <div className="signup-card">

        <div className="signup-left">
          <h1>Create Account 🚀</h1>
          <p>
            Join ShopSphere and enjoy
            amazing shopping experience.
          </p>
        </div>

        <div className="signup-right">
          <h2>Sign Up</h2>

          <form onSubmit={handleSubmit}>
            <div className="input-box">
              <FaUser />
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
              />
            </div>

            <div className="input-box">
              <FaEnvelope />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
              />
            </div>

            <div className="input-box">
              <FaPhone />
              <input
                type="tel"
                name="phone"
                placeholder="Mobile Number"
                value={formData.phone}
                onChange={handleChange}
                autoComplete="tel"
              />
            </div>

            <div className="input-box">
              <FaLock />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="new-password"
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            <div className="input-box">
              <FaLock />
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                autoComplete="new-password"
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            {error && (
              <p className="error" role="alert">
                {error}
              </p>
            )}

            <button
              className="signup-btn"
              type="submit"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <div className="divider">
            <span></span>
            <p>OR SIGN UP WITH</p>
            <span></span>
          </div>

          <div className="social-login">
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={() =>
                setError("Google signup failed. Please try again.")
              }
              useOneTap={false}
              theme="outline"
              size="large"
              text="signup_with"
              shape="rectangular"
              width="250"
            />
          </div>

          <p className="login-link">
            Already have an account?
            <Link to="/login"> Login</Link>
          </p>
        </div>

      </div>
    </section>
  );
}

export default Signup;
