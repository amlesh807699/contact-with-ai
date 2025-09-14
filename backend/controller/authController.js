const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const { MailerSend, EmailParams, Recipient, Sender } = require("mailersend");

const User = require("../models/User");
const Otp = require("../models/Otp");

// MailerSend setup
const mailerSend = new MailerSend({
  apiKey: "mlsn.02c4423190183e08269ed030a836fb03620c04d96cfef4f6625f3779a15dbfd6"
});

// Generate OTP
function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Send email function
async function sendEmail(toEmail, subject, htmlContent) {
  const from = new Sender("no-reply@test-ywj2lpnd9xkg7oqz.mlsender.net", "My App");
  const recipients = [new Recipient(toEmail, "User")];

  const emailParams = new EmailParams()
    .setFrom(from)
    .setTo(recipients)
    .setSubject(subject)
    .setHtml(htmlContent)
    .setText(htmlContent.replace(/<[^>]+>/g, ""));

  await mailerSend.email.send(emailParams);
}

// ---------------------- CONTROLLER FUNCTIONS ----------------------

// Register user
exports.registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!email || !password || !name) return res.status(400).json({ message: "All fields required" });

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({ name, email, password: hashedPassword });

    const otp = generateOTP();
    const otpHash = crypto.createHash("sha256").update(otp).digest("hex");
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 min expiry

    await Otp.create({ userId: newUser._id, otpHash, expiresAt });

    // Send OTP to admin email
    await sendEmail("h2314715@gmail.com", "Your OTP Code", `<h1>Your OTP: ${otp}</h1>`);

    res.json({ message: "OTP sent to admin email" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Verify OTP
exports.verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const otpDoc = await Otp.findOne({ userId: user._id });
    if (!otpDoc) return res.status(400).json({ message: "No OTP found" });

    if (otpDoc.expiresAt < new Date()) return res.status(400).json({ message: "OTP expired" });

    const otpHash = crypto.createHash("sha256").update(otp).digest("hex");
    if (otpDoc.otpHash !== otpHash) return res.status(400).json({ message: "Invalid OTP" });

    user.isVerified = true;
    await user.save();
    await Otp.deleteMany({ userId: user._id });

    res.json({ message: "Account verified successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Login user
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    if (!user.isVerified) return res.status(403).json({ message: "Account not verified" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Invalid password" });

    // Generate JWT token
    const token = jwt.sign(
      { userid: user._id, name: user.name, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "1h" }
    );

    res.json({
      message: "Login successful",
      token
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
