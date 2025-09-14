import React, { useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import gsap from "gsap";
import "../css/Navbar.css"; // ✅ custom CSS

const Navbar = () => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const navRef = useRef(null);

  const remove = () => {
    localStorage.removeItem("token");
    navigate("/register");
  };

  // GSAP Hover Animation
  useEffect(() => {
    const links = navRef.current.querySelectorAll("a, button");
    links.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        gsap.to(el, { scale: 1.2, duration: 0.3, ease: "back.out(2)" });
      });
      el.addEventListener("mouseleave", () => {
        gsap.to(el, { scale: 1, duration: 0.3 });
      });
    });
  }, []);

  return (
    <motion.div
      ref={navRef}
      className="navbar"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, type: "spring" }}
    >
      {token ? (
        <>
          <Link to="/">Home</Link>
          <Link to="/atoz">a-z</Link>
          <Link to="/add">Add Contact</Link>
          <Link to="/all">All Contacts</Link>
         
          <Link to="/ai">AI Search</Link>
          <button onClick={remove}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/register">Register</Link>
          <Link to="/login">Login</Link>
        </>
      )}
    </motion.div>
  );
};

export default Navbar;
