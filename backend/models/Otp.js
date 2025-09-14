const mongoose = require("mongoose");

const OtpSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  otpHash: { type: String, required: true },
  type: { type: String, enum: ["email_verify", "reset"], default: "email_verify" },
  expiresAt: { type: Date, required: true }
});

module.exports = mongoose.model("Otp", OtpSchema);
