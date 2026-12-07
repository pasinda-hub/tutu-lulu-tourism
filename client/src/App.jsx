import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// ─── CORE LAYOUT IMPORTS (FROM COMPONENTS/COMMON) ─────────────────
import Header from "./components/common/Header.jsx"; 
import Footer from "./components/common/Footer.jsx";
// ─── PAGE VIEW IMPORTS (FROM PAGES) ─────────────────────────────
import HomePage from "./pages/Home.jsx";
import AdvancedBookingPage from "./pages/Booking.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Login from "./pages/Login.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import Destinations from "./pages/Destinations.jsx";
import DestinationDetails from "./pages/DestinationDetails.jsx";
import Tours from "./pages/Tours.jsx"; // 🔮 FIXED: Imported your standalone Tours catalog file
import TourDetails from "./pages/TourDetails.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  // Global Dark Mode state management synchronized with localStorage
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("darkMode");
    return savedTheme ? JSON.parse(savedTheme) : false;
  });

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  return (
    <Router>
      <div 
        style={{ 
          minHeight: "100vh", 
          display: "flex",
          flexDirection: "column",
          backgroundColor: darkMode ? "#0a0a0a" : "#f0f4ff",
          transition: "background-color 0.4s ease"
        }}
      >
        {/* State parameters safely passed down down to clear the TypeError crash */}
        <Header darkMode={darkMode} setDarkMode={setDarkMode} />
        {/* Dynamic content rendering grid wrapper */}
        <main style={{ flex: 1 }}>
          <Routes>
            {/* Main Application Router Views */}
            <Route path="/" element={<HomePage darkMode={darkMode} />} />

            {/* FIXED: Booking page now accepts a tour ID param, with a fallback for demo mode */}
            <Route path="/booking/:id" element={<AdvancedBookingPage darkMode={darkMode} />} />
            <Route path="/booking" element={<AdvancedBookingPage darkMode={darkMode} />} />

            <Route path="/about" element={<About darkMode={darkMode} />} />
            <Route path="/contact" element={<Contact darkMode={darkMode} />} />
            <Route path="/login" element={<Login darkMode={darkMode} />} />
            <Route path="/admin" element={<AdminDashboard darkMode={darkMode} />} />
            
            {/* Destination pages mappings */}
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/destinations/:id" element={<DestinationDetails />} />
            
            {/* ─── FIXED TOUR ROUTING SYSTEM ───────────────────────── */}
            {/* 🔮 FIXED: /tours now cleanly renders your actual dedicated catalog view page! */}
            <Route path="/tours" element={<Tours darkMode={darkMode} />} /> 
            <Route path="/tours/:id" element={<TourDetails />} />

            {/* Fallback Catch-all Route for 404 validation */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}