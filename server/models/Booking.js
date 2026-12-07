import mongoose from "mongoose";

const BookingSchema = new mongoose.Schema({
  tourId: { type: String, required: true },
  customerName: { type: String, required: true },
  customerEmail: { type: String, required: true },
  destination: { type: String, required: true },
  packageName: { type: String, required: true },
  startDate: { type: Date, required: true },
  durationDays: { type: Number, required: true },
  people: { type: Number, required: true },
  totalAmount: { type: Number, required: true }, 
  paymentMethod: { type: String, required: true },
  paymentStatus: { type: String, enum: ["pending", "paid", "failed"], default: "pending" }
}, { timestamps: true });

export default mongoose.model("Booking", BookingSchema);