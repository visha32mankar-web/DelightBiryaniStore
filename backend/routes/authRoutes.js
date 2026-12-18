
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const {
  sendOTP,
  verifyOTP,
  registerWithEmail,
  loginWithEmail,
  getMyProfile } = require("../controllers/authController");

// router.get("/profile", authMiddleware, (req, res) => {
//   res.json({
//     success: true,
//     message: "Protected route working",
//     user: req.user,
//   });
// });

//get logged user profile
router.get("/profile", authMiddleware, getMyProfile);


router.post("/send-otp", sendOTP);
router.post("/verify-otp", (req, res, next) => {
  console.log("VERIFY OTP ROUTE HIT");
  console.log("BODY:", req.body);
  next();
}, verifyOTP);

router.post("/register-email", registerWithEmail);
router.post("/login-email", loginWithEmail);

module.exports = router;

