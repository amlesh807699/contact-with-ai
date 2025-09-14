import axios from "axios";
import React, { useEffect, useState } from "react";
import { FiPhone, FiMail } from "react-icons/fi";
import "../css/All.css";

const All = () => {
  const [contact, setContact] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    const getcontacts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/contacts/all", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setContact(res.data);
      } catch (err) {
        console.error("Error fetching contacts:", err.response?.data || err.message);
      }
    };

    getcontacts();
  }, []);

  return (
    <div className="all-bg">
      {contact.length > 0 ? (
        <div className="contacts-container">
          {contact.map((r) => (
            <div key={r._id} className="contact-card">
              <p><strong>Name:</strong> {r.name}</p>
              <p><strong>Email:</strong> {r.emails}</p>
              <p><strong>Phone:</strong> {r.phones}</p>
              <p><strong>Notes:</strong> {r.notes}</p>
              <p><strong>Tags:</strong> {r.tags}</p>
              <div className="contact-icons">
                {r.phones && <a href={`tel:${r.phones}`}><FiPhone /></a>}
                {r.emails && <a href={`mailto:${r.emails}`}><FiMail /></a>}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="no-contact">No contacts found.</p>
      )}
    </div>
  );
};

export default All;
