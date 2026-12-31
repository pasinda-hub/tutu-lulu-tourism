import express from "express";
import ContactMessage from "../models/ContactMessage.js";
import { authenticateToken, requireAdmin } from "../middleware.js";
import { sendAdminEmail } from "../utils/sendAdminEmail.js";

const router = express.Router();

// Public: submit Contact Us message
router.post("/", async (req, res, next) => {
  try {
    const { name, email, message } = req.body;
    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return res.status(400).json({ message: "Name, email, and message are required" });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanMessage = message.trim();

    const saved = await ContactMessage.create({
      name: cleanName,
      email: cleanEmail,
      message: cleanMessage,
    });

    try {
      await sendAdminEmail({
        subject: `New Contact Message from ${cleanName}`,
        replyTo: cleanEmail,
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1f2937;">
            <h2 style="color: #4f46e5;">New Contact Us Message — Tutu Lulu Tourism</h2>
            <p><strong>Name:</strong> ${cleanName}</p>
            <p><strong>Email:</strong> ${cleanEmail}</p>
            <p><strong>Message:</strong></p>
            <p style="background: #f3f4f6; padding: 12px; border-left: 4px solid #4f46e5;">
              ${cleanMessage}
            </p>
          </div>
        `,
      });
    } catch (mailErr) {
      console.error("Contact admin email failed:", mailErr);
    }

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