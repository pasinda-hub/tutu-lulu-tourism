import React from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function TourDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const tours = JSON.parse(localStorage.getItem("tours")) || [];
  const tour = tours[id];

  if (!tour) {
    return <h2 style={{ color: "white", textAlign: "center" }}>Tour not found</h2>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <img src={tour.image} alt={tour.title} style={styles.image} />
        <h1>{tour.title}</h1>
        <p><strong>Category:</strong> {tour.category}</p>
        <p><strong>Duration:</strong> {tour.days} Days</p>
        <p><strong>Price:</strong> ${tour.price}</p>

        <button style={styles.button} onClick={() => navigate(-1)}>
          ⬅ Back
        </button>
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
    marginTop: "20px",
    padding: "10px 20px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    color: "white",
    fontWeight: "600",
  },
};
