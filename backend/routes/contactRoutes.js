import express from "express";
import Contact from "../models/contactModel.js";

const router = express.Router();

// Add contact
router.post("/", async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    if (!name || !email || !phone) return res.status(400).json({ error: "All fields required" });
    const newContact = new Contact({ name, email, phone });
    const saved = await newContact.save();
    res.json(saved);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get contacts with pagination
router.get("/", async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const skip = (page - 1) * limit;
    const contacts = await Contact.find().skip(skip).limit(limit).sort({ createdAt: -1 });
    const total = await Contact.countDocuments();
    res.json({ contacts, total });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// Delete contact
router.delete("/:id", async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
