import React from "react";
import { Routes, Route } from "react-router-dom";

// ─── IMPORTING PAGES FROM THE PAGES DIRECTORY ────────────
import HomePage from "../pages/Home";
import AdvancedBookingPage from "../pages/Booking";
import Login from "../pages/Login";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Destinations from "../pages/Destinations";
import DestinationDetails from "../pages/DestinationDetails";
import Tours from "../pages/Tours"; // 🌟 ADDED IMPORT FOR TOURS
import TourDetails from "../pages/TourDetails";
import AdminDashboard from "../pages/AdminDashboard";
import NotFound from "../pages/NotFound";

export default function AppRoutes({ darkMode }) {
  return (
    <Routes>
      {/* Core Website Routes */}
      <Route path="/" element={<HomePage darkMode={darkMode} />} />
      <Route path="/about" element={<About darkMode={darkMode} />} />
      <Route path="/contact" element={<Contact darkMode={darkMode} />} />
      <Route path="/login" element={<Login darkMode={darkMode} />} />
      
      {/* Booking and Catalog Routes */}
      <Route path="/booking" element={<AdvancedBookingPage darkMode={darkMode} />} />
      <Route path="/booking/:id" element={<AdvancedBookingPage darkMode={darkMode} />} />
      
      {/* Tours Section */}
      <Route path="/tours" element={<Tours darkMode={darkMode} />} /> {/* 🌟 ADDED ROUTE FOR TOURS */}
      <Route path="/tours/:id" element={<TourDetails />} />
      
      {/* Destinations Section */}
      <Route path="/destinations" element={<Destinations />} />
      <Route path="/destinations/:id" element={<DestinationDetails />} />
      
      {/* Management / Admin Panels */}
      <Route path="/admin" element={<AdminDashboard darkMode={darkMode} />} />

      {/* 404 Fallback Route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}