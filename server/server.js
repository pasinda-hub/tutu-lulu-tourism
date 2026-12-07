import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import { logger, errorHandler } from "./middleware.js";

import tourRouter from "./routes/tourRoutes.js";
import bookingRouter from "./routes/bookingRoutes.js";
import authRouter from "./routes/auth.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(logger);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("🍃 MongoDB Connectivity Secured Framework Active"))
  .catch((err) => console.error("Database initialization connection error:", err));

app.use("/api/tours", tourRouter);
app.use("/api/bookings", bookingRouter);
app.use("/api/auth", authRouter);

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Node Engine Microservice Online on port: ${PORT}`));