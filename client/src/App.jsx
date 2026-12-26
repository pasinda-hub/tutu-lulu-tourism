import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/common/Header.jsx";
import Footer from "./components/common/Footer.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

import HomePage from "./pages/Home.jsx";
import AdvancedBookingPage from "./pages/Booking.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Login from "./pages/Login.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import Destinations from "./pages/Destinations.jsx";
import DestinationDetails from "./pages/DestinationDetails.jsx";
import Tours from "./pages/Tours.jsx";
import TourDetails from "./pages/TourDetails.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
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
          transition: "background-color 0.4s ease",
        }}
      >
        <Header darkMode={darkMode} setDarkMode={setDarkMode} />

        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<HomePage darkMode={darkMode} />} />
            <Route path="/booking/:id" element={<AdvancedBookingPage darkMode={darkMode} />} />
            <Route path="/booking" element={<AdvancedBookingPage darkMode={darkMode} />} />
            <Route path="/about" element={<About darkMode={darkMode} />} />
            <Route path="/contact" element={<Contact darkMode={darkMode} />} />
            <Route path="/login" element={<Login darkMode={darkMode} />} />

            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminDashboard darkMode={darkMode} />
                </ProtectedRoute>
              }
            />

            <Route path="/tours" element={<Tours darkMode={darkMode} />} />
            <Route path="/tours/:id" element={<TourDetails />} />

            <Route path="/destinations" element={<Destinations />} />
            <Route path="/destinations/:id" element={<DestinationDetails />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}