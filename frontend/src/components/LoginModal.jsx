import React, { useState } from "react";

import {
  loginWithEmail,
  registerWithEmail,
  sendOTP,
  verifyOTP,
} from "../services/authService";

// Eye Icon
const EyeIcon = ({ visible }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="21"
    height="21"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {visible ? (
      <>
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ) : (
      <>
        <path d="M3 3l18 18" />
        <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
        <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c6.5 0 10 7 10 7a15.8 15.8 0 0 1-4 4.8" />
        <path d="M6.2 6.2C3.5 8 2 12 2 12s3.5 7 10 7c1.3 0 2.5-.3 3.6-.7" />
      </>
    )}
  </svg>
);

const LoginModal = ({ handleClose, onLoginSuccess }) => {
  const [activePage, setActivePage] = useState("login");
  const [loginType, setLoginType] = useState("phone");

  const [showOTP, setShowOTP] = useState(false);

  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [otp, setOtp] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [showRegisterSuccess, setShowRegisterSuccess] = useState(false);

  // EMAIL LOGIN
  const handleEmailLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      if (!email.trim() || !password) {
        setError("Please enter email and password.");
        return;
      }

      await loginWithEmail(email.trim(), password);

      // Update Navbar immediately after successful email login.
      if (onLoginSuccess) {
        await onLoginSuccess();
      }

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // EMAIL REGISTER
  const handleEmailRegister = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      if (password.length < 6) {
        setError("Password must contain at least 6 characters.");
        return;
      }

      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }

      if (!/^[6-9]\d{9}$/.test(mobile)) {
        setError("Please enter a valid 10-digit mobile number.");
        return;
      }

      const response = await registerWithEmail({
        name: name.trim(),
        email: email.trim(),
        mobile,
        password,
      });

      // alert(response.message || "Registration successful!");
      setShowRegisterSuccess(true);

      setActivePage("login");
      setLoginType("email");

      setPassword("");
      setConfirmPassword("");

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Registration failed."
      );
    } finally {
      setLoading(false);
    }
  };

  // SEND OTP
  const handleSendOTP = async () => {
    try {
      setLoading(true);
      setError("");

      if (!/^[6-9]\d{9}$/.test(mobile)) {
        setError("Please enter a valid mobile number.");
        return;
      }

      await sendOTP(mobile);

      setOtp("");
      setShowOTP(true);

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to send OTP."
      );
    } finally {
      setLoading(false);
    }
  };

  // VERIFY OTP
  const handleVerifyOTP = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      if (otp.length !== 6) {
        setError("Please enter a valid 6-digit OTP.");
        return;
      }

      await verifyOTP(mobile, otp);

      // Update Navbar immediately after successful OTP login.
      if (onLoginSuccess) {
        await onLoginSuccess();
      }

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Invalid OTP."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      onClick={handleClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-md rounded-xl shadow-lg p-6 relative my-6"
      >

        {/* CLOSE BUTTON */}

        <button
          type="button"
          onClick={handleClose}
          className="absolute top-4 right-4 text-xl text-gray-500 hover:text-black"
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

          <p className="text-sm text-gray-500 mt-1">
            {activePage === "login" && "Welcome Back!"}
            {activePage === "register" && "Create Your Account"}
            {activePage === "forgot" && "Reset Your Password"}
          </p>

        </div>

        {/* ERROR MESSAGE */}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded-lg mb-4 text-center">
            {error}
          </div>
        )}

        {/* ================= LOGIN PAGE ================= */}

        {activePage === "login" && (

          <>

            {!showOTP && (
              <div className="flex justify-center mb-6">

                <button
                  type="button"
                  onClick={() => {
                    setLoginType("phone");
                    setError("");
                  }}
                  className={`px-6 py-2 font-medium ${loginType === "phone"
                    ? "border-b-2 border-black text-black"
                    : "text-gray-400"
                    }`}
                >
                  Phone
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setLoginType("email");
                    setError("");
                  }}
                  className={`px-6 py-2 font-medium ${loginType === "email"
                    ? "border-b-2 border-black text-black"
                    : "text-gray-400"
                    }`}
                >
                  Email
                </button>

              </div>
            )}

            {/* PHONE LOGIN */}

            {loginType === "phone" && !showOTP && (

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendOTP();
                }}
                className="space-y-5"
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
                      setMobile(
                        e.target.value.replace(/\D/g, "").slice(0, 10)
                      )
                    }
                    maxLength={10}
                    className="w-full outline-none text-sm"
                    required
                  />

                </div>

                <button
                  type="submit"
                  disabled={!/^[6-9]\d{9}$/.test(mobile) || loading}
                  className="w-full py-3 rounded-lg font-medium bg-[var(--color-secondary)] text-white hover:bg-[var(--color-primary)] disabled:bg-gray-300"
                >
                  {loading ? "Sending OTP..." : "Continue"}
                </button>

              </form>
            )}

            {/* PHONE OTP */}

            {loginType === "phone" && showOTP && (

              <form
                onSubmit={handleVerifyOTP}
                className="space-y-5"
              >

                <p className="text-center text-sm text-gray-500">
                  Enter the 6-digit OTP sent to +91 {mobile}
                </p>

                <input
                  type="text"
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={(e) =>
                    setOtp(
                      e.target.value.replace(/\D/g, "").slice(0, 6)
                    )
                  }
                  maxLength={6}
                  className="w-full border border-gray-300 rounded-xl px-3 py-3 text-center tracking-widest outline-none"
                  required
                />

                <button
                  type="submit"
                  disabled={loading || otp.length !== 6}
                  className="w-full py-3 rounded-lg bg-green-600 text-white font-medium hover:bg-green-700 disabled:bg-gray-300"
                >
                  {loading ? "Verifying..." : "Verify OTP"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowOTP(false);
                    setOtp("");
                    setError("");
                  }}
                  className="w-full text-sm text-blue-600 hover:underline"
                >
                  Change Mobile Number
                </button>

                <button
                  type="button"
                  onClick={handleSendOTP}
                  disabled={loading}
                  className="w-full text-sm text-[#990033] hover:underline"
                >
                  Resend OTP
                </button>

              </form>
            )}

            {/* EMAIL LOGIN */}

            {loginType === "email" && (

              <form
                onSubmit={handleEmailLogin}
                className="space-y-4"
              >

                <input
                  type="email"
                  placeholder="Enter Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-gray-300 rounded-xl px-3 py-3 text-sm outline-none focus:border-[#990033]"
                  required
                />

                {/* PASSWORD WITH EYE ICON */}

                <div className="relative">

                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full border border-gray-300 rounded-xl px-3 py-3 pr-12 text-sm outline-none focus:border-[#990033]"
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#990033]"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    <EyeIcon visible={showPassword} />
                  </button>

                </div>

                <div className="text-right">

                  <button
                    type="button"
                    onClick={() => {
                      setActivePage("forgot");
                      setError("");
                    }}
                    className="text-sm text-[#990033] hover:underline font-medium"
                  >
                    Forgot Password?
                  </button>

                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-lg font-medium bg-[var(--color-secondary)] text-white hover:bg-[var(--color-primary)] disabled:bg-gray-400"
                >
                  {loading ? "Logging in..." : "Login"}
                </button>

              </form>
            )}

            {/* REGISTER LINK */}

            <div className="text-center mt-6 pt-5">

              <p className="text-sm text-gray-600">

                Don't have an account?

                <button
                  type="button"
                  onClick={() => {
                    setActivePage("register");
                    setError("");
                  }}
                  className="ml-2 text-[#990033] font-semibold hover:underline"
                >
                  Create Account
                </button>

              </p>

            </div>

          </>
        )}

        {/* ================= REGISTER PAGE ================= */}

        {activePage === "register" && (

          <form
            onSubmit={handleEmailRegister}
            className="space-y-4"
          >

            <input
              type="text"
              placeholder="Enter Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-3 py-3 text-sm outline-none focus:border-[#990033]"
              required
            />

            <input
              type="email"
              placeholder="Enter Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-3 py-3 text-sm outline-none focus:border-[#990033]"
              required
            />

            <div className="flex items-center border border-gray-300 rounded-xl px-3 py-3">

              <span className="text-gray-700 mr-3">
                +91
              </span>

              <input
                type="tel"
                placeholder="Mobile Number"
                value={mobile}
                onChange={(e) =>
                  setMobile(
                    e.target.value.replace(/\D/g, "").slice(0, 10)
                  )
                }
                maxLength={10}
                className="w-full outline-none text-sm"
                required
              />

            </div>

            {/* CREATE PASSWORD WITH EYE ICON */}

            <div className="relative">

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Create Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-3 py-3 pr-12 text-sm outline-none focus:border-[#990033]"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#990033]"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                <EyeIcon visible={showPassword} />
              </button>

            </div>

            {/* CONFIRM PASSWORD WITH EYE ICON */}

            <div className="relative">

              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-3 py-3 pr-12 text-sm outline-none focus:border-[#990033]"
                required
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#990033]"
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
              >
                <EyeIcon visible={showConfirmPassword} />
              </button>

            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg font-medium bg-[var(--color-secondary)] text-white hover:bg-[var(--color-primary)] disabled:bg-gray-400"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>

            <p className="text-center text-sm text-gray-600 pt-2">

              Already have an account?

              <button
                type="button"
                onClick={() => {
                  setActivePage("login");
                  setError("");
                }}
                className="ml-2 text-[#990033] font-semibold hover:underline"
              >
                Login
              </button>

            </p>

          </form>
        )}

        {/* ================= FORGOT PASSWORD PAGE ================= */}

        {activePage === "forgot" && (

          <form
            onSubmit={(e) => e.preventDefault()}
            className="space-y-5"
          >

            <div className="text-center mb-4">

              <div className="w-16 h-16 mx-auto rounded-full bg-pink-50 text-[#990033] flex items-center justify-center text-3xl mb-3">
                🔐
              </div>

              <p className="text-sm text-gray-500 leading-relaxed">
                Enter your registered email address.
                We will help you reset your password.
              </p>

            </div>

            <input
              type="email"
              placeholder="Enter Registered Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-3 py-3 text-sm outline-none focus:border-[#990033]"
              required
            />

            <button
              type="submit"
              className="w-full py-3 rounded-lg font-medium bg-[var(--color-secondary)] text-white hover:bg-[var(--color-primary)]"
            >
              Send Reset Link
            </button>

            <button
              type="button"
              onClick={() => {
                setActivePage("login");
                setError("");
              }}
              className="w-full text-sm text-[#990033] font-semibold hover:underline"
            >
              ← Back to Login
            </button>

          </form>
        )}


        {/* ================= LOGIN SUCCESS POPUP ================= */}
        {/* REGISTRATION SUCCESS POPUP */}
        {showRegisterSuccess && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 p-4"
          >
            <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl p-7 text-center">

              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-4xl font-bold">
                ✓
              </div>

              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Registration Successful!
              </h2>

              <p className="text-gray-500 mb-6">
                Your account has been created successfully.
                Please login to continue.
              </p>

              <button
                type="button"
                onClick={() => {
                  setShowRegisterSuccess(false);

                  setActivePage("login");
                  setLoginType("email");

                  setPassword("");
                  setConfirmPassword("");
                  setEmail(email);
                  setError("");
                }}
                className="w-full bg-[#990033] hover:bg-[#7a0029] text-white py-3 rounded-lg font-semibold transition"
              >
                Go to Login
              </button>

            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default LoginModal;