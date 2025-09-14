const express = require("express");
const verifyToken = require("../middleware/auth");
const {
  addContact,
  getAllContacts,
  getGroupedContacts,
  searchContacts,
  updateContact,
  deleteContact,
  aiSearchContacts
} = require("../controllers/contactController");

const router = express.Router();

// Routes
router.post("/add", verifyToken, addContact);
router.get("/all", verifyToken, getAllContacts);
router.get("/grouped", verifyToken, getGroupedContacts);
router.post("/search", verifyToken, searchContacts);
router.put("/:id", verifyToken, updateContact);
router.delete("/:id", verifyToken, deleteContact);
router.post("/ai-search", verifyToken, aiSearchContacts);

module.exports = router;
