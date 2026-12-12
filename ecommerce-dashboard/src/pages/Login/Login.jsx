// // import { useState } from "react";
// // import { Link, useNavigate } from "react-router-dom";

// // import {
// //   FaEye,
// //   FaEyeSlash,
// //   FaGoogle,
// //   FaGithub,
// //   FaEnvelope,
// //   FaLock,
// // } from "react-icons/fa";

// // import API from "../../api/axios";

// // import "./Login.css";

// // function Login() {
// //   const navigate = useNavigate();

// //   const [showPassword, setShowPassword] = useState(false);

  
// //   const [loading, setLoading] = useState(false);

// //   const [error, setError] = useState("");

// //   const savedUser =
// //   JSON.parse(
// //     localStorage.getItem("registeredUser")
// //   ) || {};

// // const [email, setEmail] = useState(
// //   savedUser.email || ""
// // );

// // const [password, setPassword] = useState(
// //   savedUser.password || ""
// // );

// // const handleLogin = (e) => {
// //   e.preventDefault();

// //   setError("");

// //   if (!email.trim() || !password.trim()) {
// //     setError("Please fill all fields");
// //     return;
// //   }

// //   const savedUser =
// //     JSON.parse(
// //       localStorage.getItem("registeredUser")
// //     );

// //   if (!savedUser) {
// //     setError(
// //       "No account found. Please Sign Up first."
// //     );
// //     return;
// //   }

// //   if (
// //     email.trim() !== savedUser.email ||
// //     password !== savedUser.password
// //   ) {
// //     setError("Invalid email or password");
// //     return;
// //   }

// //   localStorage.setItem(
// //     "user",
// //     JSON.stringify(savedUser)
// //   );

// //   alert("Login Successful ✅");

// //   navigate("/");
// // };
   
// //   return (
// //     <section className="login-page">
// //       <div className="login-card">
// //         {/* LEFT */}

// //         <div className="login-left">
// //           <h1>Welcome Back 👋</h1>

// //           <p>
// //             Login to your ShopSphere account and continue shopping.
// //           </p>

// //           <img
// //             src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=600"
// //             alt="login"
// //           />
// //         </div>

// //         {/* RIGHT */}

// //         <div className="login-right">
// //           <h2>Login</h2>

// //           <form onSubmit={handleLogin}>
// //             {/* Email */}

// //             <div className="input-box">
// //               <FaEnvelope />

// //               <input
// //                 type="email"
// //                 placeholder="Enter Email"
// //                 value={email}
// //                 onChange={(e) => setEmail(e.target.value)}
// //               />
// //             </div>

// //             {/* Password */}

// //             <div className="input-box">
// //               <FaLock />

// //               <input
// //                 type={showPassword ? "text" : "password"}
// //                 placeholder="Enter Password"
// //                 value={password}
// //                 onChange={(e) =>
// //                   setPassword(e.target.value)
// //                 }
// //               />

// //               <span
// //                 onClick={() =>
// //                   setShowPassword(!showPassword)
// //                 }
// //               >
// //                 {showPassword ? (
// //                   <FaEyeSlash />
// //                 ) : (
// //                   <FaEye />
// //                 )}
// //               </span>
// //             </div>

// //             {/* Error */}

// //             {error && <p className="error">{error}</p>}

// //             {/* Remember */}

// //             <div className="login-options">
// //               <label>
// //                 <input type="checkbox" />
// //                 Remember Me
// //               </label>

// //               <Link to="/forgot-password">
// //                 Forgot Password?
// //               </Link>
// //             </div>

// //             {/* Login */}

// //             <button
// //               type="submit"
// //               className="login-btn"
// //               disabled={loading}
// //             >
// //               {loading ? "Logging In..." : "Login"}
// //             </button>
// //           </form>

// //           {/* Divider */}

// //           <div className="divider">OR</div>

// //           {/* Google */}

// //           <button className="google-btn">
// //             <FaGoogle />
// //             Continue with Google
// //           </button>

// //           {/* GitHub */}

// //           <button className="github-btn">
// //             <FaGithub />
// //             Continue with GitHub
// //           </button>

// //           {/* Signup */}

// //           <p className="signup-text">
// //             Don't have an account?

// //             <Link to="/signup"> Sign Up </Link>
// //           </p>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// // export default Login;



// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";

// import {
//   FaEye,
//   FaEyeSlash,
//   FaGoogle,
//   FaGithub,
//   FaEnvelope,
//   FaLock,
// } from "react-icons/fa";

// import API from "../../api/axios";

// import "./Login.css";

// function Login() {
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleLogin = async (e) => {
//     e.preventDefault();

//     setError("");

//     if (!email.trim() || !password.trim()) {
//       setError("Please fill all fields");
//       return;
//     }

//     try {
//       setLoading(true);

//       const response = await API.post("/auth/login", {
//         email: email.trim(),
//         password: password,
//       });

//       console.log("Login Response:", response.data);

//       // Save JWT Token
//       if (response.data.token) {
//         localStorage.setItem(
//           "token",
//           response.data.token
//         );
//       }

//       // Save User
//       if (response.data.user) {
//         localStorage.setItem(
//           "user",
//           JSON.stringify(response.data.user)
//         );
//       } else {
//         localStorage.setItem(
//           "user",
//           JSON.stringify({
//             email: email.trim(),
//           })
//         );
//       }

//       alert("Login Successful ✅");

//       navigate("/");

//     } catch (error) {
//       console.error("Login Error:", error);

//       setError(
//         error.response?.data?.message ||
//           "Invalid email or password"
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <section className="login-page">

//       <div className="login-card">

//         {/* LEFT SIDE */}
//         <div className="login-left">

//           <h1>
//             Welcome Back 👋
//           </h1>

//           <p>
//             Login to your ShopSphere account
//             and continue shopping.
//           </p>

//           <img
//             src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=600"
//             alt="login"
//           />

//         </div>

//         {/* RIGHT SIDE */}
//         <div className="login-right">

//           <h2>
//             Login
//           </h2>

//           <form onSubmit={handleLogin}>

//             {/* EMAIL */}
//             <div className="input-box">

//               <FaEnvelope />

//               <input
//                 type="email"
//                 placeholder="Enter Email"
//                 value={email}
//                 onChange={(e) =>
//                   setEmail(e.target.value)
//                 }
//               />

//             </div>

//             {/* PASSWORD */}
//             <div className="input-box">

//               <FaLock />

//               <input
//                 type={
//                   showPassword
//                     ? "text"
//                     : "password"
//                 }
//                 placeholder="Enter Password"
//                 value={password}
//                 onChange={(e) =>
//                   setPassword(e.target.value)
//                 }
//               />

//               <span
//                 onClick={() =>
//                   setShowPassword(
//                     !showPassword
//                   )
//                 }
//                 style={{
//                   cursor: "pointer",
//                 }}
//               >
//                 {showPassword ? (
//                   <FaEyeSlash />
//                 ) : (
//                   <FaEye />
//                 )}
//               </span>

//             </div>

//             {/* ERROR */}
//             {error && (
//               <p className="error">
//                 {error}
//               </p>
//             )}

//             {/* OPTIONS */}
//             <div className="login-options">

//               <label>
//                 <input type="checkbox" />
//                 Remember Me
//               </label>

//               <Link to="/forgot-password">
//                 Forgot Password?
//               </Link>

//             </div>

//             {/* LOGIN BUTTON */}
//             <button
//               type="submit"
//               className="login-btn"
//               disabled={loading}
//             >
//               {loading
//                 ? "Logging In..."
//                 : "Login"}
//             </button>

//           </form>

//           {/* DIVIDER */}
//           <div className="divider">
//             OR
//           </div>

//           {/* GOOGLE */}
//           <button
//             type="button"
//             className="google-btn"
//           >
//             <FaGoogle />
//             Continue with Google
//           </button>

//           {/* GITHUB */}
//           <button
//             type="button"
//             className="github-btn"
//           >
//             <FaGithub />
//             Continue with GitHub
//           </button>

//           {/* SIGNUP */}
//           <p className="signup-text">

//             Don't have an account?

//             <Link to="/signup">
//               {" "}Sign Up
//             </Link>

//           </p>

//         </div>

//       </div>

//     </section>
//   );
// }

// export default Login;







import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";

import {
  FaEye,
  FaEyeSlash,
  FaGithub,
  FaEnvelope,
  FaLock,
  FaArrowRight,
} from "react-icons/fa";

import API from "../../api/axios";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const saveLogin = (data) => {
    const token = data?.token;
    const user = data?.user;

    if (!token) {
      throw new Error("Authentication token not received.");
    }

    localStorage.setItem("token", token);

    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    }

    navigate("/");
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const response = await API.post("/auth/login", {
        email: email.trim(),
        password,
      });

      saveLogin(response.data);

      console.log("Remember Me:", rememberMe);
    } catch (error) {
      console.error("Login Error:", error);

      setError(
        error.response?.data?.message ||
        error.message ||
        "Invalid email or password"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    setError("");

    try {
      if (!credentialResponse?.credential) {
        throw new Error("Google authentication token not received.");
      }

      setLoading(true);

      const response = await API.post("/auth/google", {
        credential: credentialResponse.credential,
      });

      saveLogin(response.data);
    } catch (error) {
      console.error("Google Login Error:", error);

      setError(
        error.response?.data?.message ||
        error.message ||
        "Google login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="login-page">
      <div className="login-card">

        <div className="login-left">
          <div className="login-brand">
            <span className="brand-icon">S</span>
            <span>ShopSphere</span>
          </div>

          <div className="login-left-content">
            <span className="login-eyebrow">
              YOUR SHOPPING DESTINATION
            </span>

            <h1>
              Welcome
              <br />
              <span>Back!</span>
            </h1>

            <p>
              Discover products you love.
              Sign in and continue your shopping
              journey with ShopSphere.
            </p>
          </div>

          <img
            src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=900"
            alt="Shopping experience"
          />

          <div className="login-image-overlay"></div>

          <div className="login-left-footer">
            Premium Shopping. Seamless Experience.
          </div>
        </div>

        <div className="login-right">

          <div className="login-heading">
            <span className="login-eyebrow">
              WELCOME BACK
            </span>

            <h2>Sign In</h2>

            <p>
              Enter your details to access your account.
            </p>
          </div>

          <form onSubmit={handleLogin}>

            <label className="login-label">
              Email Address
            </label>

            <div className="input-box">
              <FaEnvelope />

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <label className="login-label">
              Password
            </label>

            <div className="input-box">
              <FaLock />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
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

            {error && (
              <p className="error" role="alert">
                {error}
              </p>
            )}

            <div className="login-options">
              <label className="remember-label">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                Remember Me
              </label>

              <Link to="/forgot-password">
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              className="login-btn"
              disabled={loading}
            >
              {loading ? "Signing In..." : "Sign In"}
              {!loading && <FaArrowRight />}
            </button>
          </form>

          <div className="divider">
            <span></span>
            <p>OR CONTINUE WITH</p>
            <span></span>
          </div>

          <div className="social-login">

            <div className="google-btn">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => setError("Google login failed. Please try again.")}
                useOneTap={false}
                theme="outline"
                size="large"
                text="signin_with"
                shape="rectangular"
                width="250"
              />
            </div>

            <button
              type="button"
              className="github-btn"
              onClick={() =>
                setError("GitHub login is not configured yet.")
              }
            >
              <FaGithub />
              GitHub
            </button>

          </div>

          <p className="signup-text">
            Don't have an account?
            <Link to="/signup"> Create Account</Link>
          </p>

        </div>
      </div>
    </section>
  );
}

export default Login;
