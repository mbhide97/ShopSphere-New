 
import "./ForgotPassword.css";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaEnvelope, FaArrowLeft } from "react-icons/fa";
import API from "../../api/axios";

function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setError("Please enter email address.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(trimmedEmail)) {
      setError("Please enter a valid email.");
      return;
    }

    try {
      setLoading(true);

      const response = await API.post("/auth/forgot-password", {
        email: trimmedEmail,
      });

      if (response.data?.success) {
        navigate("/verify-otp", {
          state: { email: trimmedEmail },
        });
      } else {
        setError(response.data?.message || "Unable to send OTP.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to send OTP. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="forgot-page">
      <div className="forgot-card">
        <div className="forgot-top">
          <h1>Forgot Password?</h1>
          <p>
            Don't worry! Enter your registered email address
            and we'll send you an OTP to reset your password.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="input-box">
            <FaEnvelope className="icon" />

            <input
              type="email"
              placeholder="Enter Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          {error && <p className="error">{error}</p>}

          <button
            type="submit"
            className="forgot-btn"
            disabled={loading}
          >
            {loading ? "Sending OTP..." : "Send OTP"}
          </button>
        </form>

        <div className="back-login">
          <Link to="/login">
            <FaArrowLeft />
            Back to Login
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ForgotPassword;
