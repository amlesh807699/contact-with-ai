const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const bodyParser = require("body-parser"); // added
const connectDB = require("./config/db");
const authRoutes = require("./routes/Auth");
const contactRoutes = require("./routes/Contact");

dotenv.config();

// Log all env variables (for debugging only — remove in production)
console.log("Loaded Environment Variables:");
console.log({
  PORT: process.env.PORT,
  MONGO_URI: process.env.MONGO_URI,
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN,
  MAILERSEND_API_KEY: process.env.MAILERSEND_API_KEY,
  MAIL_FROM: process.env.MAIL_FROM,
  MAIL_FROM_NAME: process.env.MAIL_FROM_NAME,
  OTP_EXPIRY_MIN: process.env.OTP_EXPIRY_MIN,
  FRONTEND_URL: process.env.FRONTEND_URL
});

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());

// Using body-parser explicitly
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/contacts", contactRoutes);

// Server port
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
