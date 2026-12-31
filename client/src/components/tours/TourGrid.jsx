import { useEffect, useState } from "react";
import TourCard from "./TourCard";

const API_URL = import.meta.env.VITE_API_URL || "https://tutu-lulu-api.onrender.com";

const TourGrid = ({ filter = "all", sortBy = "popular", darkMode = false }) => {
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadTours() {
      try {
        setLoading(true);
        setError("");
        const res = await fetch(`${API_URL}/api/tours`);
        if (!res.ok) throw new Error("Failed to load tours");
        const data = await res.json();
        if (active) setTours(Array.isArray(data) ? data : []);
      } catch (err) {
        if (active) setError(err.message || "Error fetching tours");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadTours();
    return () => {
      active = false;
    };
  }, []);

  const filtered = tours.filter((tour) => {
    if (filter === "all") return true;
    return (tour.category || "").toLowerCase() === filter.toLowerCase();
  });

  const sorted = [...filtered].sort((a, b) => {
    const priceA = a.price ?? a.packages?.[0]?.pricePerDay ?? 0;
    const priceB = b.price ?? b.packages?.[0]?.pricePerDay ?? 0;
    if (sortBy === "price-low") return priceA - priceB;
    if (sortBy === "price-high") return priceB - priceA;
    if (sortBy === "rating") return (b.rating || 4.8) - (a.rating || 4.8);
    return 0;
  });

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "48px", color: darkMode ? "#fff" : "#1f2937" }}>
        Loading tours...
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ textAlign: "center", padding: "48px", color: "#f5576c" }}>
        {error}
      </div>
    );
  }

  if (sorted.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "48px", color: darkMode ? "#ccc" : "#6b7280" }}>
        No tours found for this filter.
      </div>
    );
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
        gap: "24px",
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "24px",
      }}
    >
      {sorted.map((tour) => (
        <TourCard key={tour._id || tour.id} tour={tour} darkMode={darkMode} />
      ))}
    </div>
  );
};

export default TourGrid;