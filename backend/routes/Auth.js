const express = require("express");
const { registerUser, verifyOtp, loginUser } = require("../controllers/authController");

const router = express.Router();

// Routes
router.post("/register", registerUser);
router.post("/verify", verifyOtp);
router.post("/login", loginUser);

module.exports = router;
