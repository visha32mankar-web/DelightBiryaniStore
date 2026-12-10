
const express = require("express");
const router = express.Router();

const authMiddlware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");


router.get(
    "/dashboard",
    authMiddlware,
    adminMiddleware,
    (req, res) => {
        res.status(200).json({
            sucess: true,
            message: "Welcome to Admin Dashboard ",
            admin: req.user
        });
    }
);

module.exports = router;