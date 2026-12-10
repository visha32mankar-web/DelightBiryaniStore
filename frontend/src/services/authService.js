
import API from "./api";

// const API = "http://localhost:5000/api/auth";

// export const sendOTP = (mobile) => {
//   return axios.post(`${API}/send-otp`, { mobile });
// }

export const sendOTP = async (mobile) => {
  try {
    const response = await API.post(
      "/auth/send-otp",{ 
        mobile 
      }
    );

      // For development Testing only
    if (response.data.otp) {
      console.log("Your Test OTP:", response.data.otp);
    }

    return response.data;

  } catch (error) {
    console.error(
      "Send OTP Error:",
       error.response?.data || error.message
      );

    throw error;
  }
};


//for verify otp
export const verifyOTP = async (mobile, otp) => {
  try{
    const response = await API.post("/auth/verify-otp",{
      mobile,
      otp,
    });

    if(response.data.token){
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("role",response.data.role);
    }
    return response.data;
  }catch(error){
    console.log(
      "Verify OTP Error:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// REGISTER WITH EMAIL
export const registerWithEmail = async (userData) => {
    const response = await API.post(
      "/auth/register-email",
        userData 
      );
    return response.data;
  } 

// LOGIN WITH EMAIL
export const loginWithEmail = async (email, password) => {
  try{
    const response = await API.post(
      "/auth/login-email",
      {
      email, 
      password,
    }
  );

    if(response.data.token){
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("role",response.data.role);
    }
    return response.data;
  }catch(error){
    console.log(
      "Login Error:",
      error.response?.data || error.message
    );
    throw error;
  }
};


// export const loginWithEmail = (email, password) =>{
//   return axios.post(`${API}`)
// }

