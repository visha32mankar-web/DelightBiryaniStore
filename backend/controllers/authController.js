const OTP = require("../models/otpModel");
const jwt = require("jsonwebtoken");
const twilio = require("twilio");
const User = require("../models/User");
const bcrypt = require("bcryptjs");

// Generate a six-digit OTP.
const generateOTP = () =>
    Math.floor(100000 + Math.random() * 900000).toString();

// Normalize Indian mobile numbers to a 10-digit value.
const normalizeMobile = (value) => {
    const digits = String(value || "").replace(/\D/g, "");

    if (digits.length === 12 && digits.startsWith("91")) {
        return digits.slice(2);
    }

    return digits;
};

// Create a JWT for the authenticated user.
const createToken = (user) => {
    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is missing from the backend .env file.");
    }

    return jwt.sign(
        {
            id: user._id,
            role: user.role || "user",
            mobile: user.mobile || "",
        },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );
};

// Return only fields that the frontend needs.
const safeUser = (user) => ({
    _id: user._id,
    name: user.name || "",
    email: user.email || "",
    mobile: user.mobile || "",
    role: user.role || "user",
    profileImage: user.profileImage || "",
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
});

// -----------------------------------------------------------------------------
// SEND OTP
// POST /api/auth/send-otp
// -----------------------------------------------------------------------------
exports.sendOTP = async (req, res) => {
    try {
        const mobile = normalizeMobile(req.body.mobile);

        if (!/^[6-9]\d{9}$/.test(mobile)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid 10-digit Indian mobile number.",
            });
        }

        const otp = generateOTP();
        const expiresAt = new Date(Date.now() + 3 * 60 * 1000);

        // Remove any previous OTP for this mobile number.
        await OTP.deleteMany({ mobile });

        await OTP.create({
            mobile,
            otp,
            expiresAt,
        });

        const twilioConfigured = Boolean(
            process.env.TWILIO_SID &&
            process.env.TWILIO_AUTH_TOKEN &&
            process.env.TWILIO_PHONE
        );

        if (twilioConfigured) {
            const client = twilio(
                process.env.TWILIO_SID,
                process.env.TWILIO_AUTH_TOKEN
            );

            await client.messages.create({
                body: `Your Delight Biryani Store OTP is ${otp}`,
                from: process.env.TWILIO_PHONE,
                to: `+91${mobile}`,
            });
        } else if (process.env.NODE_ENV === "production") {
            await OTP.deleteMany({ mobile });

            return res.status(500).json({
                success: false,
                message: "SMS service is not configured. Please try again later.",
            });
        }

        const result = {
            success: true,
            message: "OTP sent/generated successfully.",
        };

        // Keep the existing frontend contract: authService.js can read data.otp.
        // This is only returned in development. Never expose OTP in production.
        if (process.env.NODE_ENV !== "production") {
            result.otp = otp;
            console.log("Development OTP generated successfully.");
        }

        return res.status(200).json(result);
    } catch (error) {
        console.error("SEND OTP ERROR:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to send OTP.",
        });
    }
};

// -----------------------------------------------------------------------------
// VERIFY OTP / MOBILE LOGIN
// POST /api/auth/verify-otp
// -----------------------------------------------------------------------------
exports.verifyOTP = async (req, res) => {
    try {
        const mobile = normalizeMobile(req.body.mobile);
        const enteredOtp = String(req.body.otp || "").trim();

        if (!/^[6-9]\d{9}$/.test(mobile) || !/^\d{6}$/.test(enteredOtp)) {
            return res.status(400).json({
                success: false,
                message: "A valid mobile number and six-digit OTP are required.",
            });
        }

        const otpRecord = await OTP.findOne({ mobile });

        if (!otpRecord) {
            return res.status(400).json({
                success: false,
                message: "OTP not found. Please request a new OTP.",
            });
        }

        if (
            !otpRecord.expiresAt ||
            new Date(otpRecord.expiresAt).getTime() <= Date.now()
        ) {
            await OTP.deleteMany({ mobile });

            return res.status(400).json({
                success: false,
                message: "OTP expired. Please request a new OTP.",
            });
        }

        if (String(otpRecord.otp).trim() !== enteredOtp) {
            return res.status(400).json({
                success: false,
                message: "Invalid OTP. Please check and try again.",
            });
        }

        let user = await User.findOne({ mobile });

        if (!user) {
            user = await User.create({
                name: "New User",
                email: `${mobile}@example.com`,
                mobile,
                role: "user",
            });
        }

        const token = createToken(user);

        // OTP is single-use; delete it after successful verification.
        await OTP.deleteMany({ mobile });

        return res.status(200).json({
            success: true,
            message: "Login successful.",
            token,
            role: user.role || "user",
            user: safeUser(user),
        });
    } catch (error) {
        console.error("VERIFY OTP ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to verify OTP.",
        });
    }
};

// -----------------------------------------------------------------------------
// REGISTER WITH EMAIL
// POST /api/auth/register-email
// -----------------------------------------------------------------------------
exports.registerWithEmail = async (req, res) => {
    try {
        const name = String(req.body.name || "").trim();
        const email = String(req.body.email || "").trim().toLowerCase();
        const password = String(req.body.password || "");
        const mobile = req.body.mobile
            ? normalizeMobile(req.body.mobile)
            : "";

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Name, email and password are required.",
            });
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address.",
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 6 characters.",
            });
        }

        if (mobile && !/^[6-9]\d{9}$/.test(mobile)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid 10-digit Indian mobile number.",
            });
        }

        const conditions = [{ email }];
        if (mobile) conditions.push({ mobile });

        const existingUser = await User.findOne({ $or: conditions });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "An account with this email or mobile number already exists.",
            });
        }

        const newUser = {
            name,
            email,
            password,
            role: "user",
        };

        if (mobile) newUser.mobile = mobile;

        // User model hashes password in its pre-save hook.
        const user = await User.create(newUser);

        return res.status(201).json({
            success: true,
            message: "User registered successfully.",
            user: safeUser(user),
        });
    } catch (error) {
        console.error("EMAIL REGISTRATION ERROR:", error);

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email or mobile number is already registered.",
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to register user.",
        });
    }
};

// -----------------------------------------------------------------------------
// LOGIN WITH EMAIL
// POST /api/auth/login-email
// -----------------------------------------------------------------------------
exports.loginWithEmail = async (req, res) => {
    try {
        const email = String(req.body.email || "").trim().toLowerCase();
        const password = String(req.body.password || "");

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required.",
            });
        }

        const user = await User.findOne({ email });

        if (!user || !user.password) {
            return res.status(400).json({
                success: false,
                message: "Invalid email or password.",
            });
        }

        const passwordMatches = await bcrypt.compare(password, user.password);

        if (!passwordMatches) {
            return res.status(400).json({
                success: false,
                message: "Invalid email or password.",
            });
        }

        const token = createToken(user);

        return res.status(200).json({
            success: true,
            message: "Login successful.",
            token,
            role: user.role || "user",
            user: safeUser(user),
        });
    } catch (error) {
        console.error("EMAIL LOGIN ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Server error during login.",
        });
    }
};

// -----------------------------------------------------------------------------
// GET LOGGED-IN USER PROFILE
// GET /api/auth/profile
// -----------------------------------------------------------------------------
exports.getMyProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select(
            "-password -otp -otpExpire"
        );

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found.",
            });
        }

        return res.status(200).json({
            success: true,
            user: safeUser(user),
        });
    } catch (error) {
        console.error("GET PROFILE ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch profile.",
        });
    }
};

// -----------------------------------------------------------------------------
// UPDATE LOGGED-IN USER PROFILE
// PUT /api/auth/profile
// Route must use upload.single("profileImage").
// -----------------------------------------------------------------------------
exports.updateMyProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found.",
            });
        }

        if (req.body.name !== undefined) {
            if (
                typeof req.body.name !== "string" ||
                !req.body.name.trim()
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Name cannot be empty.",
                });
            }

            user.name = req.body.name.trim();
        }

        if (req.body.email !== undefined) {
            if (typeof req.body.email !== "string") {
                return res.status(400).json({
                    success: false,
                    message: "Invalid email address.",
                });
            }

            const normalizedEmail = req.body.email.trim().toLowerCase();

            // Blank email leaves the existing email unchanged.
            if (normalizedEmail) {
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
                    return res.status(400).json({
                        success: false,
                        message: "Please enter a valid email address.",
                    });
                }

                const existingUser = await User.findOne({
                    email: normalizedEmail,
                    _id: { $ne: user._id },
                });

                if (existingUser) {
                    return res.status(409).json({
                        success: false,
                        message: "This email address is already registered.",
                    });
                }

                user.email = normalizedEmail;
            }
        }

        if (req.file) {
            user.profileImage = `/uploads/profiles/${req.file.filename}`;
        }

        await user.save();

        const updatedUser = await User.findById(user._id).select(
            "-password -otp -otpExpire"
        );

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully.",
            user: safeUser(updatedUser),
        });
    } catch (error) {
        console.error("UPDATE PROFILE ERROR:", error);

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email address is already registered.",
            });
        }

        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message,
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to update profile.",
        });
    }
};
