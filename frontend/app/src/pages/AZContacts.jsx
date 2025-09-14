import React, { useEffect, useState } from "react";
import gsap from "gsap";
import { FiPhone, FiMail } from "react-icons/fi";
import axios from "axios";
import "../css/atoz.css";

const AZContacts = () => {
  const [groups, setGroups] = useState({});
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Fetch all contacts grouped by default
  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/contacts/grouped", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        const data = await res.json();
        setGroups(data);

        // animate groups in
        gsap.fromTo(
          ".contact-group",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: "power3.out" }
        );
      } catch (err) {
        console.error("Error fetching contacts:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchContacts();
  }, []);

  // Handle search using backend
  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        "http://localhost:5000/api/contacts/search",
        { q: search },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      // Group results by first letter
      const groupedResults = res.data.reduce((acc, contact) => {
        const letter = contact.name[0].toUpperCase();
        if (!acc[letter]) acc[letter] = [];
        acc[letter].push(contact);
        return acc;
      }, {});

      setGroups(groupedResults);

      // animate search results
      gsap.fromTo(
        ".contact-group",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: "power3.out" }
      );
    } catch (err) {
      console.error("Error searching contacts:", err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p className="loading">Loading contacts...</p>;

  return (
    <div className="az-container">
      <form onSubmit={handleSearch}>
        <input
          type="text"
          className="search-bar"
          placeholder="🔍 Search contacts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </form>

      {Object.keys(groups).length === 0 && (
        <p className="no-results">No contacts found</p>
      )}

      {Object.keys(groups).map((letter) => (
        <div key={letter} className="contact-group">
          <h2 className="letter-header">{letter}</h2>
          <ul className="contact-list">
            {groups[letter].map((contact) => (
              <li key={contact._id} className="contact-card">
                <div className="contact-info">
                  <span className="contact-name">{contact.name}</span>
                  {contact.phones && (
                    <a href={`tel:${contact.phones}`} className="icon-btn">
                      <FiPhone />
                    </a>
                  )}
                  {contact.emails && (
                    <a href={`mailto:${contact.emails}`} className="icon-btn">
                      <FiMail />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default AZContacts;
