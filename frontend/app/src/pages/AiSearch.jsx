import axios from "axios";
import React, { useState } from "react";
import { motion } from "framer-motion";
import "../css/AiSearch.css";

const AiSearch = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) return alert("Please log in first");

    setLoading(true);
    try {
      const res = await axios.post(
        "http://localhost:5000/api/contacts/ai-search",
        { q: query },
        { headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" } }
      );
      setResults(res.data.results || []);
    } catch (err) {
      alert(err.response?.data?.message || "Search failed");
    }
    setLoading(false);
  };

  return (
    <div className="ai-bg">
      {/* Floating blobs */}
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>

      <motion.div
        className="ai-card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2>🤖 AI Contact Search</h2>
        <form onSubmit={handleSearch} style={{ display: "flex", gap: "10px" }}>
          <input
            type="text"
            placeholder="Search contacts (e.g., 'John tag:Work')"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={loading}
          >
            {loading ? "Searching..." : "Search"}
          </motion.button>
        </form>

        {results.length > 0 ? (
          results.map((contact) => (
            <motion.div
              key={contact._id}
              className="result-card"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <p><strong>Name:</strong> {contact.name}</p>
              <p><strong>Emails:</strong> {contact.emails?.join(", ")}</p>
              <p><strong>Phones:</strong> {contact.phones?.join(", ")}</p>
              <p><strong>Notes:</strong> {contact.notes}</p>
              <p><strong>Tags:</strong> {contact.tags?.join(", ")}</p>
            </motion.div>
          ))
        ) : (
          !loading && <p className="no-results">No contacts found</p>
        )}
      </motion.div>
    </div>
  );
};

export default AiSearch;
