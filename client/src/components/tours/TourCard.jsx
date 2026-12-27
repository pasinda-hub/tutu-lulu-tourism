
import { Link } from "react-router-dom";

const TourCard = ({ tour, darkMode = false }) => {
  const tourId = tour._id || tour.id;

  const title =
    tour.title || tour.destinations?.[0] || "Sri Lanka Tour";

  const rawLocation =
    tour.location ||
    (Array.isArray(tour.destinations) && tour.destinations.length > 0
      ? tour.destinations.join(", ")
      : "Sri Lanka");

  const location = /sri lanka/i.test(rawLocation)
    ? rawLocation
    : `${rawLocation}, Sri Lanka`;

  const price =
    tour.price ?? tour.packages?.[0]?.pricePerDay ?? 0;

  const days =
    tour.days ?? tour.maxAllowedDays ?? 5;

  const photo =
    tour.image ||
    tour.photo ||
    "https://images.unsplash.com/photo-1587502536263-3d5b0b1b89b4";

  // GOOGLE MAPS SEARCH URL
  const googleMapsUrl =
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      location
    )}`;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        borderRadius: "20px",
        overflow: "hidden",
        background: darkMode
          ? "rgba(255,255,255,0.06)"
          : "#ffffff",
        border: darkMode
          ? "1px solid rgba(255,255,255,0.12)"
          : "1px solid rgba(0,0,0,0.08)",
        boxShadow: "0 10px 28px rgba(0,0,0,0.08)",
      }}
    >

      {/* TOUR IMAGE */}
      <div
        style={{
          width: "100%",
          height: "210px",
          overflow: "hidden",
          flexShrink: 0,
        }}
      >
        <img
          src={photo}
          alt={title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            display: "block",
          }}
        />
      </div>

      {/* TOUR INFORMATION */}
      <div
        style={{
          padding: "18px 20px",
          display: "flex",
          flexDirection: "column",
          flex: 1,
          justifyContent: "space-between",
          gap: "12px",
          color: darkMode ? "#f8fafc" : "#1f2937",
        }}
      >

        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              gap: "8px",
            }}
          >
            <h3
              style={{
                margin: 0,
                fontSize: "18px",
                fontWeight: 700,
              }}
            >
              {title}
            </h3>

            <span
              style={{
                fontSize: "12px",
                opacity: 0.75,
                whiteSpace: "nowrap",
              }}
            >
              {days} Days
            </span>
          </div>

          <p
            style={{
              margin: "4px 0 10px",
              fontSize: "13px",
              color: "#667eea",
              fontWeight: 600,
            }}
          >
            {location}
          </p>

          <p
            style={{
              margin: 0,
              fontSize: "13px",
              lineHeight: 1.5,
              opacity: 0.82,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            Explore {location} with curated stops, local guides,
            and flexible packages.
          </p>
        </div>

        {/* PRICE AND BUTTONS */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            paddingTop: "10px",
            borderTop: darkMode
              ? "1px solid rgba(255,255,255,0.08)"
              : "1px solid rgba(0,0,0,0.06)",
          }}
        >

          <span
            style={{
              fontSize: "18px",
              fontWeight: 800,
              color: "#d97706",
            }}
          >
            ${price}
          </span>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "8px",
            }}
          >

            {/* EXPLORE BUTTON */}
            <Link
              to={`/tours/${tourId}`}
              style={styles.exploreButton}
            >
              Explore →
            </Link>

            {/* GOOGLE MAPS BUTTON */}
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={styles.googleButton}
            >
              🌍 Explore With Google
            </a>

          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  exploreButton: {
    padding: "9px 16px",
    borderRadius: "999px",
    fontSize: "13px",
    fontWeight: 600,
    textDecoration: "none",
    color: "#fff",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    whiteSpace: "nowrap",
  },

  googleButton: {
    padding: "9px 14px",
    borderRadius: "999px",
    fontSize: "12px",
    fontWeight: 600,
    textDecoration: "none",
    color: "#fff",
    background: "linear-gradient(135deg, #4285F4, #2463c5)",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    whiteSpace: "nowrap",
  },
};

export default TourCard;
