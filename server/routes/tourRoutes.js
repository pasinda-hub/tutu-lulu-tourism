import express from "express";
import Tour from "../models/Tour.js";
import { authenticateToken, requireAdmin } from "../middleware.js";

const router = express.Router();

// GET all tours (public)
router.get("/", async (req, res) => {
  try {
    const tours = await Tour.find().sort({ createdAt: -1 });
    res.status(200).json(tours);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch tours", error: error.message });
  }
});

// GET single tour by ID (public)
router.get("/:id", async (req, res) => {
  try {
    const tour = await Tour.findById(req.params.id);
    if (!tour) {
      return res.status(404).json({ message: "Tour not found" });
    }
    res.status(200).json(tour);
  } catch (error) {
    res.status(500).json({ message: "Error fetching tour", error: error.message });
  }
});

// CREATE a new tour (admin only)
router.post("/", authenticateToken, requireAdmin, async (req, res) => {
  try {
    const newTour = new Tour(req.body);
    const savedTour = await newTour.save();
    res.status(201).json(savedTour);
  } catch (error) {
    res.status(400).json({ message: "Failed to create tour", error: error.message });
  }
});

// UPDATE a tour (admin only)
router.put("/:id", authenticateToken, requireAdmin, async (req, res) => {
  try {
    const updatedTour = await Tour.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedTour) {
      return res.status(404).json({ message: "Tour not found" });
    }
    res.status(200).json(updatedTour);
  } catch (error) {
    res.status(400).json({ message: "Failed to update tour", error: error.message });
  }
});

// DELETE a tour (admin only)
router.delete("/:id", authenticateToken, requireAdmin, async (req, res) => {
  try {
    const deletedTour = await Tour.findByIdAndDelete(req.params.id);
    if (!deletedTour) {
      return res.status(404).json({ message: "Tour not found" });
    }
    res.status(200).json({ message: "Tour deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete tour", error: error.message });
  }
});

export default router;