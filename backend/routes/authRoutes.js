
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

const {
  sendOTP,
  verifyOTP,
  registerWithEmail,
  loginWithEmail,
  getMyProfile,
  updateMyProfile
} = require("../controllers/authController");

// Get logged-in user's profile
router.get("/profile", authMiddleware, getMyProfile);

// Update logged-in user's profile
router.put(
    "/profile",
    authMiddleware,
    upload.single("profileImage"),
    updateMyProfile
);

router.post("/send-otp", sendOTP);
router.post("/verify-otp", (req, res, next) => {
  console.log("VERIFY OTP ROUTE HIT");
  console.log("BODY:", req.body);
  next();
}, verifyOTP);


router.post("/register-email", registerWithEmail);
router.post("/login-email", loginWithEmail);

module.exports = router;

