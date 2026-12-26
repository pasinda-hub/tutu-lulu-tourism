import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function TourDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [tour, setTour] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchTour() {
      try {
        setLoading(true);
        setError("");
        const res = await fetch(`${API_URL}/api/tours/${id}`);
        if (!res.ok) {
          throw new Error(res.status === 404 ? "Tour not found" : "Failed to load tour");
        }
        const data = await res.json();
        if (active) setTour(data);
      } catch (err) {
        if (active) setError(err.message || "Tour not found");
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchTour();
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return <h2 style={{ color: "white", textAlign: "center", paddingTop: 80 }}>Loading tour...</h2>;
  }

  if (error || !tour) {
    return (
      <div style={{ color: "white", textAlign: "center", paddingTop: 80 }}>
        <h2>{error || "Tour not found"}</h2>
        <button style={styles.button} onClick={() => navigate("/tours")}>
          ⬅ Back to Tours
        </button>
      </div>
    );
  }

  const title = tour.title || tour.destinations?.[0] || "Sri Lanka Tour";
  const price = tour.price ?? tour.packages?.[0]?.pricePerDay ?? 0;
  const image =
    tour.image || "https://images.unsplash.com/photo-1587502536263-3d5b0b1b89b4";

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <img src={image} alt={title} style={styles.image} />
        <h1>{title}</h1>
        <p><strong>Category:</strong> {tour.category || "culture"}</p>
        <p><strong>Duration:</strong> {tour.days || tour.maxAllowedDays || 5} Days</p>
        <p><strong>Price:</strong> ${price}</p>
        {Array.isArray(tour.destinations) && tour.destinations.length > 0 && (
          <p><strong>Destinations:</strong> {tour.destinations.join(", ")}</p>
        )}

        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 20 }}>
          <button style={styles.button} onClick={() => navigate(-1)}>
            ⬅ Back
          </button>
          <button style={styles.button} onClick={() => navigate(`/booking/${tour._id}`)}>
            Book Now →
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#0a0a0a",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    color: "white",
  },
  card: {
    background: "rgba(255,255,255,0.05)",
    padding: "30px",
    borderRadius: "16px",
    maxWidth: "500px",
    width: "100%",
    backdropFilter: "blur(10px)",
    textAlign: "center",
  },
  image: {
    width: "100%",
    height: "250px",
    objectFit: "cover",
    borderRadius: "12px",
    marginBottom: "20px",
  },
  button: {
    padding: "10px 20px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    color: "white",
    fontWeight: "600",
  },
};