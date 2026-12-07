import mongoose from "mongoose";

const TourSchema = new mongoose.Schema({
  destinations: [{ type: String, required: true }], 
  packages: [
    {
      name: { type: String, required: true },       
      pricePerDay: { type: Number, required: true } 
    }
  ],
  availableDateRange: {
    start: { type: String, required: true }, 
    end: { type: String, required: true }   
  },
  maxAllowedDays: { type: Number, default: 14 }
}, { timestamps: true });

export default mongoose.model("Tour", TourSchema);