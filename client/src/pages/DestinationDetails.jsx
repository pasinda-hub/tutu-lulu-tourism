import { useParams, Link } from "react-router-dom";

export default function DestinationDetails() {
  const { id } = useParams();

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🌍 Destination Details</h1>
      <p style={styles.subtitle}>Destination ID: {id}</p>

      <p style={styles.text}>
        Discover the beauty, culture, and unique experiences this destination
        has to offer. From breathtaking landscapes to unforgettable adventures,
        your journey starts here.
      </p>

      <Link to="/destinations" style={styles.button}>
        ← Back to Destinations
      </Link>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "800px",
    margin: "auto",
    padding: "40px 20px",
    textAlign: "center",
  },
  title: {
    color: "#0d6efd",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "18px",
    marginBottom: "20px",
  },
  text: {
    fontSize: "16px",
    lineHeight: "1.6",
    marginBottom: "30px",
  },
  button: {
    display: "inline-block",
    padding: "10px 20px",
    backgroundColor: "#0d6efd",
    color: "#fff",
    textDecoration: "none",
    borderRadius: "5px",
  },
};
