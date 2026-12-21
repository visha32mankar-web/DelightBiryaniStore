const OTP = require("../models/otpModel");
const jwt = require("jsonwebtoken");
const twilio = require("twilio");
const User = require("../models/User");
const bcrypt = require("bcryptjs");

const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);

const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

exports.sendOTP = async (req, res) => {
  try {
    console.log("SEND OTP API CALLED");

    const { mobile } = req.body;

    // Normalize mobile number
    const cleanMobile = String(mobile || "").replace(/\D/g, "");

    // Support both 10-digit and 91-prefixed Indian numbers
    const nationalMobile =
      cleanMobile.length === 12 && cleanMobile.startsWith("91")
        ? cleanMobile.slice(2)
        : cleanMobile;

    // Validate mobile number
    if (!/^[6-9]\d{9}$/.test(nationalMobile)) {
      return res.status(400).json({
        success: false,
        message: "Invalid mobile number",
      });
    }

    const finalMobile = nationalMobile;
    const mobileWithCountryCode = `+91${finalMobile}`;

    // Generate OTP
    const otp = generateOTP();
    console.log("================================");
    console.log("YOUR TEST OTP:", otp);
    console.log("MOBILE NUMBER:", finalMobile);
    console.log("================================");
    // Remove previous OTP
    await OTP.deleteMany({ mobile: finalMobile });

    // Save OTP in MongoDB
    await OTP.create({
      mobile: finalMobile,
      otp,
      expiresAt: new Date(Date.now() + 3 * 60 * 1000),
    });

    console.log("OTP SAVED IN DB");

    // Send OTP using Twilio
    const message = await client.messages.create({
      body: `Your Delight App OTP is: ${otp}`,
      from: process.env.TWILIO_PHONE,
      to: mobileWithCountryCode,
    });

    console.log("SMS SENT SID:", message.sid);

    return res.status(200).json({
      success: true,
      message: "OTP sent successfully",
      otp: otp
    });

  } catch (error) {
    console.error("========== SEND OTP ERROR ==========");
    console.error("Error message:", error.message);
    console.error("Error code:", error.code);
    console.error("Twilio status:", error.status);
    console.error("Twilio details:", error.moreInfo);
    console.error("====================================");

    return res.status(500).json({
      success: false,
      message: "Failed to send OTP",
      error: error.message,
      code: error.code || null,
      debugMarker: "SEND_OTP_V2"
    });
  }
};

exports.verifyOTP = async (req, res) => {
  try {
    const { mobile, otp } = req.body;

    const cleanMobile = String(mobile || "").replace(/\D/g, "");

    const finalMobile =
      cleanMobile.length === 12 && cleanMobile.startsWith("91")
        ? cleanMobile.slice(2)
        : cleanMobile;

    if (!/^[6-9]\d{9}$/.test(finalMobile) || !otp) {
      return res.status(400).json({
        success: false,
        message: "Valid mobile number and OTP are required",
      });
    }

    const record = await OTP.findOne({
      mobile: finalMobile
    });

    console.log("========== OTP DEBUG ==========");
    console.log("Entered Mobile:", finalMobile);
    console.log("Entered OTP:", String(otp));
    console.log("MongoDB Record:", record);
    console.log("Stored OTP:", record?.otp);
    console.log("OTP Match:", record?.otp === String(otp).trim());
    console.log("================================");

    if (!record || String(record.otp).trim() !== String(otp).trim()) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    console.log("========== OTP VERIFICATION ==========");
    console.log("Mobile:", finalMobile);
    console.log("Entered OTP:", String(otp));
    console.log("OTP Record Found:", !!record);
    console.log("Stored OTP:", record ? String(record.otp) : "Not Found");
    console.log(
      "OTP Matched:",
      record ? String(record.otp) === String(otp).trim() : false
    );
    console.log("=======================================");

    if (!record || String(record.otp) !== String(otp).trim()) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    if (record.expiresAt < new Date()) {
      return res.status(400).json({
        success: false,
        message: "OTP Expired",
      });
    }

    let user = await User.findOne({ mobile: finalMobile });

    if (!user) {
      user = await User.create({
        name: "New User",
        email: `${finalMobile}@example.com`,
        mobile: finalMobile,
        role: "user",
      });
    }

    await OTP.deleteMany({ mobile: finalMobile });

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
        mobile: user.mobile,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.status(200).json({
      success: true,
      message: "Login Successful",
      token,
      role: user.role,
    });

  } catch (error) {
    console.error("VERIFY OTP ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to verify OTP",
      error: error.message,
    });
  }
};

exports.registerWithEmail = async (req, res) => {
  try {
    const { name, email, mobile, password } = req.body;

    // Basic validation
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [{ email }, { mobile }],
    });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    // Create user (password will auto-hash via pre-save)
    const user = await User.create({
      name,
      email,
      mobile,
      password,
    });

    res.status(201).json({
      success: true,
      message: "User registered successfully",
    });

  } catch (error) {
    console.error("SEND OTP ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to send OTP",
      error: error.message
    });
  }
};

exports.loginWithEmail = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      token,
      role: user.role,
      email: user.email,
    });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

// GET LOGGED-IN USER PROFILE
exports.getMyProfile = async (req, res) => {
    try {
        const userId = req.user.id;

        const user = await User.findById(userId)
            .select("-password -otp -otpExpire");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            user
        });

    } catch (error) {
        console.error("GET PROFILE ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch profile"
        });
    }
};


// UPDATE LOGGED-IN USER PROFILE
exports.updateMyProfile = async (req, res) => {
    try {
        const userId = req.user.id;
        const { name, email } = req.body;

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // UPDATE NAME
        if (name !== undefined) {
            if (typeof name !== "string" || !name.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "Name cannot be empty"
                });
            }

            user.name = name.trim();
        }

        // UPDATE EMAIL
        if (email !== undefined) {
            if (typeof email !== "string") {
                return res.status(400).json({
                    success: false,
                    message: "Invalid email"
                });
            }

            const normalizedEmail = email.trim().toLowerCase();

            if (normalizedEmail) {
                const existingUser = await User.findOne({
                    email: normalizedEmail,
                    _id: { $ne: userId }
                });

                if (existingUser) {
                    return res.status(400).json({
                        success: false,
                        message: "Email already registered"
                    });
                }

                user.email = normalizedEmail;
            }
        }

        // UPDATE PROFILE IMAGE
        if (req.file) {
            user.profileImage =
                `/uploads/profiles/${req.file.filename}`;
        }

        await user.save();

        const updatedUser = await User.findById(userId)
            .select("-password -otp -otpExpire");

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            user: updatedUser
        });

    } catch (error) {
        console.error("UPDATE PROFILE ERROR:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// UPDATE USER PROFILE
exports.updateMyProfile = async (req, res) => {

  try {

    const userId = req.user.id;

    const { name, email } = req.body;

    console.log("Received body:", req.body);
    console.log("Received file:", req.file);

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // Update username
    if (name !== undefined) {

      if (!name.trim()) {
        return res.status(400).json({
          success: false,
          message: "Name cannot be empty"
        });
      }

      user.name = name.trim();
    }

    // Update email
    if (email !== undefined) {

      const normalizedEmail = email.trim().toLowerCase();

      if (normalizedEmail) {

        const existingUser = await User.findOne({
          email: normalizedEmail,
          _id: { $ne: userId }
        });

        if (existingUser) {
          return res.status(400).json({
            success: false,
            message: "Email already registered"
          });
        }

        user.email = normalizedEmail;
      }
    }

    // Update profile image
    if (req.file) {

      user.profileImage =
        `/uploads/profiles/${req.file.filename}`;

    }

    await user.save();

    const updatedUser = await User.findById(userId)
      .select("-password -otp -otpExpire");

    return res.status(200).json({

      success: true,
      message: "Profile updated successfully",
      user: updatedUser

    });

  } catch (error) {

    console.error("UPDATE PROFILE ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }

};