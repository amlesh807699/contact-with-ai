const Contact = require("../models/Contacts");
const Fuse = require("fuse.js");
const { parseSearchQuery } = require("../utils/aiSearch");

// ------------------ CONTROLLER FUNCTIONS ------------------

// Add new contact
exports.addContact = async (req, res) => {
  try {
    const { name, emails, phones, notes, tags } = req.body;

    if (!name || !emails || !phones || !notes || !tags) {
      return res.status(400).json({ msg: "Please fill all required fields" });
    }

    const newContact = new Contact({
      name,
      emails,
      phones,
      notes,
      tags,
      owner: req.userId
    });

    await newContact.save();
    res.status(201).json(newContact);
  } catch (error) {
    res.status(500).json({ message: "Error creating contact", error: error.message });
  }
};

// Get all contacts
exports.getAllContacts = async (req, res) => {
  try {
    const contacts = await Contact.find({ owner: req.userId }).sort({ name: 1 });
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: "Error fetching contacts", error: error.message });
  }
};

// Get contacts grouped A-Z
exports.getGroupedContacts = async (req, res) => {
  try {
    const contacts = await Contact.find({ owner: req.userId }).sort({ name: 1 });

    const groups = {};
    for (let i = 65; i <= 90; i++) {
      groups[String.fromCharCode(i)] = [];
    }
    groups["#"] = [];

    contacts.forEach(contact => {
      const firstLetter = contact.name.charAt(0).toUpperCase();
      const key = /^[A-Z]$/.test(firstLetter) ? firstLetter : "#";
      groups[key].push(contact);
    });

    res.json(groups);
  } catch (error) {
    res.status(500).json({ message: "Error grouping contacts", error: error.message });
  }
};

// Search contacts using Fuse.js
exports.searchContacts = async (req, res) => {
  try {
    const { q } = req.body;
    const contacts = await Contact.find({ owner: req.userId });

    const fuse = new Fuse(contacts, {
      keys: ["name", "emails", "phones", "notes", "tags"],
      threshold: 0.35
    });

    const results = fuse.search(q).map(r => r.item);
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: "Error searching contacts", error: error.message });
  }
};

// Update contact
exports.updateContact = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, emails, phones, notes, tags } = req.body;

    const updatedContact = await Contact.findOneAndUpdate(
      { _id: id, owner: req.userId },
      { name, emails, phones, notes, tags },
      { new: true }
    );

    if (!updatedContact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    res.json(updatedContact);
  } catch (error) {
    res.status(500).json({ message: "Error updating contact", error: error.message });
  }
};

// Delete contact
exports.deleteContact = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedContact = await Contact.findOneAndDelete({
      _id: id,
      owner: req.userId
    });

    if (!deletedContact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    res.json({ message: "Contact deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting contact", error: error.message });
  }
};

// AI Search contacts
exports.aiSearchContacts = async (req, res) => {
  try {
    const { q } = req.body;
    if (!q) return res.status(400).json({ message: "Search query is required" });

    const filters = await parseSearchQuery(q);

    let mongoQuery = { owner: req.userId };

    if (filters.name) mongoQuery.name = { $regex: filters.name, $options: "i" };
    if (filters.emails) mongoQuery.emails = { $in: filters.emails };
    if (filters.phones) mongoQuery.phones = { $in: filters.phones };
    if (filters.notes) mongoQuery.notes = { $regex: filters.notes.join("|"), $options: "i" };
    if (filters.tags) mongoQuery.tags = { $in: filters.tags };
    if (filters.location) mongoQuery.notes = { $regex: filters.location, $options: "i" };

    const contacts = await Contact.find(mongoQuery);
    res.json({ query: filters, results: contacts });
  } catch (error) {
    res.status(500).json({ message: "Error performing AI search", error: error.message });
  }
};
