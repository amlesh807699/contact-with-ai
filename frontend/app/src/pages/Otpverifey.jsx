import axios from "axios";
import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import "../css/Otpverifey.css";

const Otpverifey = () => {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]); // ✅ 6 inputs
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [verified, setVerified] = useState(false);
  const inputsRef = useRef([]);

  // GSAP focus animation
  useEffect(() => {
    inputsRef.current.forEach((input) => {
      if (input) {
        input.addEventListener("focus", () => {
          gsap.to(input, { scale: 1.12, duration: 0.25, ease: "back.out(2)" });
        });
        input.addEventListener("blur", () => {
          gsap.to(input, { scale: 1, duration: 0.25 });
        });
      }
    });
  }, []);

  const handleOtpChange = (val, idx) => {
    if (!/^[0-9]?$/.test(val)) return;
    const next = [...otp];
    next[idx] = val;
    setOtp(next);

    if (val && idx < otp.length - 1) {
      inputsRef.current[idx + 1]?.focus();
    } else if (!val && idx > 0) {
      inputsRef.current[idx - 1]?.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = { email, otp: otp.join("") };

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/verify",
        form,
        { headers: { "Content-Type": "application/json" } }
      );
      setMessage(res.data.message || "✅ OTP verified successfully!");
      setVerified(true);

      // success animation
      gsap.to(".verify-btn", {
        scale: 1.1,
        boxShadow: "0px 0px 20px rgba(0,255,100,0.7)",
        duration: 0.3,
        yoyo: true,
        repeat: 1,
      });
    } catch (err) {
      setMessage(err.response?.data?.message || "❌ OTP verification failed");
      setVerified(false);

      // error shake animation
      gsap.fromTo(
        ".otp-box",
        { x: -6 },
        { x: 6, duration: 0.08, repeat: 4, yoyo: true }
      );
    }
  };

  return (
    <div className="otp-page">
      {/* Floating title */}
      <motion.h2
        className="otp-title"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        🔐 Verify Your Identity
      </motion.h2>

      <form onSubmit={handleSubmit} className="otp-form">
        <input
          className="email-input"
          type="email"
          name="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        {/* OTP Inputs */}
        <div className="otp-row">
          {otp.map((d, i) => (
            <input
              key={i}
              ref={(el) => (inputsRef.current[i] = el)}
              className="otp-box"
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={d}
              onChange={(e) => handleOtpChange(e.target.value, i)}
              required
            />
          ))}
        </div>

        <motion.button
          type="submit"
          className={`verify-btn ${verified ? "success" : ""}`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {verified ? "Verified ✅" : "Verify OTP"}
        </motion.button>
      </form>

      {message && (
        <motion.p
          className="otp-message"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {message}
        </motion.p>
      )}
    </div>
  );
};

export default Otpverifey;
