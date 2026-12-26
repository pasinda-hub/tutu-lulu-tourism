import express from "express";
import Booking from "../models/Booking.js";
import Tour from "../models/Tour.js";
import { authenticateToken, requireAdmin } from "../middleware.js";

const router = express.Router();

// Admin: view all bookings
router.get("/", authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    next(err);
  }
});

// Public: create booking
router.post("/", async (req, res, next) => {
  try {
    const {
      tourId,
      customTourName,
      customerName,
      customerEmail,
      destination,
      packageName,
      startDate,
      durationDays,
      people,
      paymentMethod,
    } = req.body;

    if (tourId === "DEMO_MODE_ID" && process.env.NODE_ENV !== "production") {
      return res.status(201).json({
        success: true,
        booking: {
          customTourName: customTourName?.trim() || "Demo Tour",
          totalAmount: 150,
          paymentStatus: "pending",
        },
      });
    }

    const tour = await Tour.findById(tourId);
    if (!tour) {
      return res.status(404).json({ message: "Tour not found" });
    }

    const selectedPkg =
      tour.packages?.find((p) => p.name === packageName) || tour.packages?.[0];
    const pricePerDay = selectedPkg ? selectedPkg.pricePerDay : tour.price || 80;
    const days = Number(durationDays || 1);
    const count = Number(people || 1);
    const totalAmount = pricePerDay * days * count;

    const cleanTourName =
      typeof customTourName === "string" && customTourName.trim()
        ? customTourName.trim()
        : tour.title || tour.destinations?.[0] || "Sri Lanka Tour";

    const booking = await Booking.create({
      tourId: tour._id,
      customTourName: cleanTourName,
      customerName: customerName?.trim(),
      customerEmail: customerEmail?.trim().toLowerCase(),
      destination: destination?.trim() || tour.destinations?.[0] || "Sri Lanka",
      packageName: selectedPkg?.name || "Standard",
      startDate,
      durationDays: days,
      people: count,
      totalAmount,
      paymentMethod: paymentMethod || "qr",
      paymentStatus: "pending",
    });

    res.status(201).json({ success: true, booking });
  } catch (err) {
    next(err);
  }
});

export default router;