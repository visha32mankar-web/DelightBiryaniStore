import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

import {
  sendOTP,
  verifyOTP,
  loginWithEmail,
} from "../services/authService";

const LoginModal = ({ isOpen, onClose, onLoginSuccess }) => {

  // ================= STATES =================

  const [loginType, setLoginType] = useState("phone");

  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showOTP, setShowOTP] = useState(false);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const navigate = useNavigate();

  // Keep the latest onClose callback without making
  // the login-checking effect run unnecessarily.
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // ================= CHECK EXISTING LOGIN =================

  useEffect(() => {

    if (!isOpen) return;

    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (token && role) {

      onCloseRef.current?.();

      if (role === "admin") {
        navigate("/admin", { replace: true });
      } else {
        navigate("/", { replace: true });
      }

    }

  }, [isOpen, navigate]);

  // ================= RESET FORM =================

  const resetForm = () => {

    setLoginType("phone");

    setMobile("");
    setOtp("");

    setEmail("");
    setPassword("");

    setShowOTP(false);

    setError("");
    setLoading(false);

  };

  // ================= CLOSE MODAL =================

  const handleClose = () => {

    if (loading) return;

    resetForm();

    onClose?.();

  };

  // ================= SAVE LOGIN DETAILS =================

  const saveLoginDetails = (response, loginMethod, loginValue) => {
    // authService currently returns response.data directly (not the Axios object).
    // This supports both a direct API payload and an Axios-style response.
    const data =
      response?.data?.data ||
      response?.data ||
      response;

    console.log("LOGIN API PAYLOAD:", {
      success: data?.success,
      hasToken: Boolean(data?.token),
      role: data?.role,
      hasUser: Boolean(data?.user),
    });

    if (!data?.token || !data?.role) {
      throw new Error(
        "Login response is missing token or user role. Check the /verify-otp API response."
      );
    }

    // Save authentication details before notifying the rest of the app.
    localStorage.setItem("token", data.token);
    localStorage.setItem("role", data.role);

    if (data.user) {
      localStorage.setItem("user", JSON.stringify(data.user));
    }

    if (loginMethod === "phone") {
      localStorage.setItem("mobile", loginValue);
    }

    if (loginMethod === "email") {
      localStorage.setItem("email", loginValue);
    }

    // Notify components that listen for authentication changes.
    window.dispatchEvent(new Event("authChanged"));

    if (typeof onLoginSuccess === "function") {
      onLoginSuccess(data.user || data);
    }

    resetForm();
    onClose?.();

    // Reload only after the token has been stored and the modal is closed.
    // This lets Navbar and other components initialize from the new session.
    window.setTimeout(() => {
      window.location.reload();
    }, 150);
  };

  // ================= SEND OTP =================

  const handleSendOTP = async (e) => {

    e.preventDefault();

    setError("");

    if (!/^[6-9]\d{9}$/.test(mobile)) {

      setError("Please enter a valid 10-digit Indian mobile number.");

      return;

    }

    try {

      setLoading(true);

      await sendOTP(mobile);

      setShowOTP(true);

      setOtp("");

      setError("");

    } catch (err) {

      console.error("SEND OTP ERROR:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Unable to send OTP. Please try again."
      );

    } finally {

      setLoading(false);

    }

  };

  // ================= VERIFY OTP =================

  const handleVerifyOTP = async (e) => {

    e.preventDefault();

    setError("");

    if (!/^\d{6}$/.test(otp)) {

      setError("Please enter a valid 6-digit OTP.");

      return;

    }

    try {

      setLoading(true);

      const response = await verifyOTP(mobile, otp);

      saveLoginDetails(response, "phone", mobile);

    } catch (err) {

      console.error("VERIFY OTP ERROR:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Invalid OTP. Please try again."
      );

    } finally {

      setLoading(false);

    }

  };

  // ================= EMAIL LOGIN =================

  const handleEmailLogin = async (e) => {

    e.preventDefault();

    setError("");

    if (!email.trim() || !password) {

      setError("Please enter your email and password.");

      return;

    }

    try {

      setLoading(true);

      const response = await loginWithEmail(
        email.trim(),
        password
      );

      saveLoginDetails(response, "email", email.trim());

    } catch (err) {

      console.error("EMAIL LOGIN ERROR:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Invalid email or password."
      );

    } finally {

      setLoading(false);

    }

  };

  // ================= CHANGE LOGIN TYPE =================

  const handleLoginType = (type) => {

    if (loading) return;

    setLoginType(type);

    setError("");

    setShowOTP(false);

    setOtp("");

  };

  // ================= CHANGE MOBILE NUMBER =================

  const handleChangeMobile = () => {

    setShowOTP(false);

    setOtp("");

    setError("");

  };

  // ================= CONDITIONAL RENDER =================

  // All React hooks are declared above this condition.
  if (!isOpen) return null;

  // ================= UI =================

  return (

    <div
      onClick={handleClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    >

      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-md rounded-xl shadow-lg p-6 relative"
      >

        {/* CLOSE BUTTON */}

        <button
          type="button"
          onClick={handleClose}
          disabled={loading}
          aria-label="Close login popup"
          className="absolute top-4 right-4 text-xl text-gray-500 hover:text-black disabled:opacity-50"
        >
          ✕
        </button>

        {/* LOGO */}

        <div className="flex flex-col items-center mb-6">

          <img
            src="/images/logo.png"
            alt="Delight Biryani Logo"
            className="h-20 w-auto object-contain mb-2"
          />

          <h2 className="text-2xl font-semibold text-gray-800">
            Delight Biryani
          </h2>

          <p className="text-lg text-gray-500 mt-1">
            {showOTP
              ? "Verify Your OTP"
              : "Log in or Sign up"}
          </p>

        </div>

        {/* LOGIN TABS */}

        {!showOTP && (

          <div className="flex justify-center mb-6 border-b">

            <button
              type="button"
              onClick={() => handleLoginType("phone")}
              disabled={loading}
              className={`px-6 py-2 font-medium ${loginType === "phone"
                  ? "border-b-2 border-black text-black"
                  : "text-gray-400"
                }`}
            >
              Phone
            </button>

            <button
              type="button"
              onClick={() => handleLoginType("email")}
              disabled={loading}
              className={`px-6 py-2 font-medium ${loginType === "email"
                  ? "border-b-2 border-black text-black"
                  : "text-gray-400"
                }`}
            >
              Email
            </button>

          </div>

        )}

        {/* ERROR MESSAGE */}

        {error && (

          <div
            role="alert"
            className="bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded-lg mb-4 text-center"
          >
            {error}
          </div>

        )}

        {/* ================= PHONE LOGIN ================= */}

        {loginType === "phone" && !showOTP && (

          <form
            onSubmit={handleSendOTP}
            className="space-y-5 max-w-sm mx-auto"
          >

            <div className="flex items-center border border-gray-300 rounded-xl px-3 py-3">

              <span className="text-gray-800 font-medium mr-3">
                +91
              </span>

              <span className="h-6 w-px bg-gray-300 mr-3"></span>

              <input
                type="tel"
                placeholder="Enter mobile number"
                value={mobile}
                onChange={(e) =>
                  setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))
                }
                maxLength={10}
                required
                autoComplete="tel-national"
                className="w-full outline-none text-sm"
              />

            </div>

            <button
              type="submit"
              disabled={
                !/^[6-9]\d{9}$/.test(mobile) || loading
              }
              className="w-full py-3 rounded-lg font-medium transition bg-[var(--color-secondary)] text-white hover:bg-[var(--color-primary)] disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed"
            >

              {loading ? "Sending OTP..." : "Continue"}

            </button>

          </form>

        )}

        {/* ================= OTP VERIFICATION ================= */}

        {loginType === "phone" && showOTP && (

          <form
            onSubmit={handleVerifyOTP}
            className="space-y-5 max-w-sm mx-auto"
          >

            <p className="text-center text-sm text-gray-500">
              Enter the 6-digit OTP sent to +91 {mobile}
            </p>

            <div className="border border-gray-300 rounded-xl px-3 py-3">

              <input
                type="text"
                inputMode="numeric"
                placeholder="Enter 6-digit OTP"
                value={otp}
                onChange={(e) =>
                  setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                }
                maxLength={6}
                required
                autoComplete="one-time-code"
                className="w-full outline-none text-center text-lg tracking-widest"
              />

            </div>

            <button
              type="submit"
              disabled={!/^\d{6}$/.test(otp) || loading}
              className="w-full py-3 rounded-lg font-medium transition bg-green-600 text-white hover:bg-green-700 disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed"
            >

              {loading ? "Verifying..." : "Verify OTP"}

            </button>

            <button
              type="button"
              onClick={handleChangeMobile}
              disabled={loading}
              className="w-full text-center text-sm text-blue-600 hover:underline"
            >
              Change Mobile Number
            </button>

          </form>

        )}

        {/* ================= EMAIL LOGIN ================= */}

        {loginType === "email" && !showOTP && (

          <form
            onSubmit={handleEmailLogin}
            className="space-y-5 max-w-sm mx-auto"
          >

            <div className="border border-gray-300 rounded-xl px-3 py-3">

              <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full outline-none text-sm"
                required
                autoComplete="email"
              />

            </div>

            <div className="border border-gray-300 rounded-xl px-3 py-3">

              <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full outline-none text-sm"
                required
                autoComplete="current-password"
              />

            </div>

            <button
              type="submit"
              disabled={loading || !email.trim() || !password}
              className="w-full py-3 rounded-lg font-medium bg-[var(--color-secondary)] text-white hover:bg-[var(--color-primary)] disabled:opacity-50 disabled:cursor-not-allowed"
            >

              {loading ? "Logging in..." : "Login"}

            </button>

          </form>

        )}

      </div>

    </div>

  );

};

export default LoginModal;