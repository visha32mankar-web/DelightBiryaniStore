import API from "./api";

// SEND MOBILE OTP
export const sendOTP = async (mobile) => {
  try {
    const response = await API.post("/auth/send-otp", { mobile });

    if (response.data.otp) {
      console.log("Your Test OTP:", response.data.otp);
    }

    return response.data;
  } catch (error) {
    console.error("Send OTP Error:", error.response?.data || error.message);
    throw error;
  }
};

// SAVE AUTHENTICATED USER
const saveAuthData = (data) => {
  if (data.token) {
    localStorage.setItem("token", data.token);
    localStorage.setItem("role", data.role || "user");
  }

  if (data.user) {
    localStorage.setItem("user", JSON.stringify(data.user));
    localStorage.setItem("name", data.user.name || "");
    localStorage.setItem("email", data.user.email || "");
    localStorage.setItem("mobile", data.user.mobile || "");
  }

  window.dispatchEvent(new Event("authChanged"));
};

// VERIFY MOBILE OTP
export const verifyOTP = async (mobile, otp) => {
  try {
    const response = await API.post("/auth/verify-otp", {
      mobile,
      otp,
    });

    saveAuthData(response.data);
    return response.data;
  } catch (error) {
    console.error("Verify OTP Error:", error.response?.data || error.message);
    throw error;
  }
};

// REGISTER WITH EMAIL
export const registerWithEmail = async (userData) => {
  try {
    const response = await API.post("/auth/register-email", userData);
    return response.data;
  } catch (error) {
    console.error("Registration Error:", error.response?.data || error.message);
    throw error;
  }
};

// LOGIN WITH EMAIL
export const loginWithEmail = async (email, password) => {
  try {
    const response = await API.post("/auth/login-email", {
      email,
      password,
    });

    saveAuthData(response.data);
    return response.data;
  } catch (error) {
    console.error("Login Error:", error.response?.data || error.message);
    throw error;
  }
};