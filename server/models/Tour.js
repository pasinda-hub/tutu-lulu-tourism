import mongoose from "mongoose";

const TourSchema = new mongoose.Schema(
  {
    title: { type: String, trim: true },
    category: {
      type: String,
      enum: ["adventure", "beach", "culture", "nature", "city", "mountain", "tropical"],
      default: "culture",
    },
    price: { type: Number, min: 0 },
    days: { type: Number, min: 1 },
    image: { type: String, trim: true },
    description: { type: String, trim: true },

    destinations: [{ type: String, required: true }],
    packages: [
      {
        name: { type: String, required: true },
        pricePerDay: { type: Number, required: true },
      },
    ],
    availableDateRange: {
      start: { type: String, required: true },
      end: { type: String, required: true },
    },
    maxAllowedDays: { type: Number, default: 14 },
  },
  { timestamps: true }
);

export default mongoose.model("Tour", TourSchema);