import axios from "axios";

const API = "http://localhost:5000/api/auth";

// export const sendOTP = (mobile) => {
//   return axios.post(`${API}/send-otp`, { mobile });
// }

export const sendOTP = async (mobile) => {
  try {
    const response = await axios.post(
      "http://localhost:5000/api/auth/send-otp",
      { mobile }
    );

    if (response.data.otp) {
      console.log("Your Test OTP:", response.data.otp);
    }

    return response.data;
  } catch (error) {
    console.error("Send OTP Error:", error.response?.data || error.message);
    throw error;
  }
};

export const verifyOTP = (mobile, otp) => {
  return axios.post(`${API}/verify-otp`, { mobile, otp });
};


// export const loginWithEmail = (email, password) =>{
//   return axios.post(`${API}`)
// }
export const loginWithEmail = (email, password) => {
  return axios.post("/api/auth/login-email", {
    email,
    password,
  });
}