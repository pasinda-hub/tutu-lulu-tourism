import express from "express";
import Booking from "../models/Booking.js";
import Tour from "../models/Tour.js";
import { authenticateToken, requireAdmin } from "../middleware.js";

const router = express.Router();

// GET all bookings (admin only)
router.get("/", authenticateToken, requireAdmin, async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch bookings", error: error.message });
  }
});

// CREATE a booking (public — customers booking a tour)
router.post("/", async (req, res) => {
  try {
    const { tourId, packageName, durationDays, people, customerName, customerEmail, destination, startDate, paymentMethod } = req.body;

    if (tourId === "DEMO_MODE_ID") {
      return res.status(201).json({
        success: true,
        booking: { totalAmount: 150, paymentStatus: "pending" }
      });
    }

    const tour = await Tour.findById(tourId);
    if (!tour) {
      return res.status(404).json({ success: false, message: "Tour configuration not found." });
    }

    const selectedPackage = tour.packages.find(pkg => pkg.name === packageName);
    if (!selectedPackage) {
      return res.status(400).json({ success: false, message: "Invalid package tier selected." });
    }

    const calculatedTotal = selectedPackage.pricePerDay * Number(durationDays) * Number(people);

    const newBooking = new Booking({
      tourId,
      customerName,
      customerEmail,
      destination,
      packageName,
      startDate,
      durationDays,
      people,
      totalAmount: calculatedTotal,
      paymentMethod,
      paymentStatus: "pending"
    });

    await newBooking.save();

    res.status(201).json({
      success: true,
      message: "Booking created successfully!",
      booking: newBooking
    });

  } catch (error) {
    console.error("Error creating booking:", error);
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;