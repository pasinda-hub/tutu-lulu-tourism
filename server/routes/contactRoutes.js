import express from "express";
import ContactMessage from "../models/ContactMessage.js";
import { authenticateToken, requireAdmin } from "../middleware.js";

const router = express.Router();

// Public: submit Contact Us message
router.post("/", async (req, res, next) => {
  try {
    const { name, email, message } = req.body;
    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return res.status(400).json({ message: "Name, email, and message are required" });
    }

    const saved = await ContactMessage.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      message: message.trim(),
    });

    res.status(201).json({
      success: true,
      message: "Message saved",
      contact: saved,
    });
  } catch (err) {
    next(err);
  }
});

// Admin: view submitted messages
router.get("/", authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    next(err);
  }
});

// Admin: mark message as read
router.patch("/:id/read", authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const updated = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { status: "read" },
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Message not found" });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

export default router;