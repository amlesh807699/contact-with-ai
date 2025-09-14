import axios from 'axios'
import React, { useState } from 'react'
import "../css/addcontact.css";


const Addcontacts = () => {
  const [form, setForm] = useState({
    name: "",
    emails: "",
    phones: "",
    notes: "",
    tags: ""
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const token = localStorage.getItem("token")

    try {
      const res = await axios.post(
        "http://localhost:5000/api/contacts/add", // ✅ Backend endpoint
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`, // ✅ Correct token format
            "Content-Type": "application/json"
          }
        }
      )

      console.log("Contact added:", res.data)
      alert("Contact added successfully!")
    } catch (err) {
      console.error("Error adding contact:", err.response?.data || err.message)
    }
  }

  return (
    <div className="add-bg">
  <div className="blob blob-1"></div>
  <div className="blob blob-2"></div>

  <form onSubmit={handleSubmit}>
    <input type="text" name="name" onChange={handleChange} value={form.name} placeholder="Name" />
    <input type="text" name="emails" onChange={handleChange} value={form.email} placeholder="Email" />
    <input type="text" name="phones" onChange={handleChange} value={form.phones} placeholder="Phones" />
    <input type="text" name="notes" onChange={handleChange} value={form.notes} placeholder="Notes" />
    <input type="text" name="tags" onChange={handleChange} value={form.tags} placeholder="Tags" />
    <button type="submit">Add Contact</button>
  </form>
</div>
  )
}

export default Addcontacts
