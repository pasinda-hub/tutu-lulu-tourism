import { Link } from "react-router-dom";

const destinations = [
  {
    id: "1",
    name: "Sigiriya",
    description: "Ancient rock fortress with breathtaking views.",
    image: "https://images.unsplash.com/photo-1587502536263-3d5b0b1b89b4"
  },
  {
    id: "2",
    name: "Ella",
    description: "Scenic hills, waterfalls, and train journeys.",
    image: "https://images.unsplash.com/photo-1604145559206-e3bce004c5b3"
  },
  {
    id: "3",
    name: "Mirissa",
    description: "Beautiful beaches and whale watching.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
  }
];

export default function Destinations() {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>🌴 Explore Destinations</h1>

      <div style={styles.grid}>
        {destinations.map((place) => (
          <div key={place.id} style={styles.card}>
            <img src={place.image} alt={place.name} style={styles.image} />
            <h2>{place.name}</h2>
            <p>{place.description}</p>
            <Link to={`/destinations/${place.id}`} style={styles.button}>
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px 20px",
    maxWidth: "1100px",
    margin: "auto",
  },
  heading: {
    textAlign: "center",
    marginBottom: "30px",
    color: "#0d6efd",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
  },
  card: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "15px",
    textAlign: "center",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
  },
  image: {
    width: "100%",
    height: "180px",
    objectFit: "cover",
    borderRadius: "6px",
    marginBottom: "10px",
  },
  button: {
    display: "inline-block",
    marginTop: "10px",
    padding: "8px 14px",
    backgroundColor: "#0d6efd",
    color: "#fff",
    textDecoration: "none",
    borderRadius: "5px",
  },
};
