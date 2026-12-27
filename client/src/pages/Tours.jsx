
import { useState } from "react";
import { Link } from "react-router-dom";
import TourGrid from "../components/tours/TourGrid";

const Tours = ({ darkMode }) => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [sortBy, setSortBy] = useState("popular");

  const filters = [
    { id: "all", name: "All Tours", icon: "🌍" },
    { id: "adventure", name: "Adventure", icon: "🏔️" },
    { id: "beach", name: "Beach", icon: "🏖️" },
    { id: "culture", name: "Cultural", icon: "🏛️" },
    { id: "nature", name: "Nature", icon: "🌲" },
    { id: "city", name: "City", icon: "🏙️" },
  ];

  const sortOptions = [
    { id: "popular", name: "Most Popular" },
    { id: "price-low", name: "Price: Low to High" },
    { id: "price-high", name: "Price: High to Low" },
    { id: "rating", name: "Highest Rated" },
  ];

  // THEME TOKENS
  const t = {
    bg: darkMode ? "#0a0a0a" : "#f0f4ff",
    text: darkMode ? "white" : "#1f2937",
    textSub: darkMode ? "rgba(255,255,255,0.7)" : "#6b7280",
    textMuted: darkMode ? "rgba(255,255,255,0.4)" : "#9ca3af",
    cardBg: darkMode ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.7)",
    cardBorder: darkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)",
    glassBg: darkMode ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.85)",
    glassBorder: darkMode ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.12)",
    filterBg: darkMode ? "rgba(255,255,255,0.05)" : "rgba(102,126,234,0.08)",
    filterBorder: darkMode ? "rgba(255,255,255,0.1)" : "rgba(102,126,234,0.2)",
    filterText: darkMode ? "rgba(255,255,255,0.8)" : "#4b5563",
    selectBg: darkMode ? "rgba(255,255,255,0.1)" : "white",
    selectBorder: darkMode ? "rgba(255,255,255,0.2)" : "rgba(102,126,234,0.3)",
    selectText: darkMode ? "white" : "#1f2937",
    labelText: darkMode ? "white" : "#667eea",
    ctaBannerBorder: darkMode ? "rgba(255,255,255,0.2)" : "rgba(102,126,234,0.25)",
    blobOpacity: darkMode ? 0.3 : 0.2,
  };

  const bgShape1 = darkMode
    ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    : "linear-gradient(135deg, #667eea55 0%, #764ba255 100%)";

  const bgShape2 = darkMode
    ? "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
    : "linear-gradient(135deg, #f093fb55 0%, #f5576c55 100%)";

  const bgShape3 = darkMode
    ? "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
    : "linear-gradient(135deg, #4facfe55 0%, #00f2fe55 100%)";

  return (
    <div
      style={{
        minHeight: "100vh",
        background: t.bg,
        position: "relative",
        overflow: "hidden",
        transition: "background 0.4s ease",
      }}
    >
      {/* ANIMATED BACKGROUND BLOBS */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 0,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            borderRadius: "50%",
            filter: "blur(100px)",
            opacity: t.blobOpacity,
            width: "600px",
            height: "600px",
            background: bgShape1,
            top: "-200px",
            right: "-200px",
            animation: "rotate 20s linear infinite",
          }}
        />

        <div
          style={{
            position: "absolute",
            borderRadius: "50%",
            filter: "blur(100px)",
            opacity: t.blobOpacity,
            width: "500px",
            height: "500px",
            background: bgShape2,
            bottom: "-150px",
            left: "-150px",
            animation: "rotate 25s linear infinite reverse",
          }}
        />

        <div
          style={{
            position: "absolute",
            borderRadius: "50%",
            filter: "blur(100px)",
            opacity: t.blobOpacity,
            width: "400px",
            height: "400px",
            background: bgShape3,
            top: "40%",
            right: "30%",
            animation: "rotate 30s linear infinite",
          }}
        />
      </div>

      {/* HERO */}
      <section
        className="tours-hero"
        style={{
          position: "relative",
          zIndex: 1,
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>

          {/* BREADCRUMB */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 20px",
              background: t.glassBg,
              backdropFilter: "blur(10px)",
              border: `1px solid ${t.glassBorder}`,
              borderRadius: "50px",
              marginBottom: "28px",
              animation: "fadeInUp 0.6s ease-out",
            }}
          >
            <span
              style={{
                fontSize: "14px",
                color: t.textSub,
                fontWeight: "500",
              }}
            >
              🏠 Home
            </span>

            <span style={{ color: t.textMuted }}>→</span>

            <span
              style={{
                fontSize: "14px",
                color: t.text,
                fontWeight: "600",
                transition: "color 0.4s",
              }}
            >
              Tours
            </span>
          </div>

          {/* TITLE */}
          <h1
            className="tours-title"
            style={{
              fontWeight: "800",
              color: t.text,
              margin: "0 0 20px",
              lineHeight: "1.1",
              animation: "fadeInUp 0.6s ease-out 0.2s backwards",
              transition: "color 0.4s ease",
            }}
          >
            Explore Our
            <span
              style={{
                background:
                  "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                display: "inline-block",
              }}
            >
              {" "}Amazing Tours
            </span>
          </h1>

          {/* SUBTITLE */}
          <p
            className="tours-subtitle"
            style={{
              color: t.textSub,
              maxWidth: "600px",
              margin: "0 auto 40px",
              lineHeight: "1.6",
              animation: "fadeInUp 0.6s ease-out 0.4s backwards",
              transition: "color 0.4s ease",
            }}
          >
            Discover hand-picked experiences and create unforgettable
            memories around the world
          </p>

          {/* STAT CARDS */}
          <div
            className="tours-stats"
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "20px",
              flexWrap: "wrap",
              animation: "fadeInUp 0.6s ease-out 0.6s backwards",
            }}
          >
            {[
              { icon: "✈️", number: "500+", label: "Tours Available" },
              { icon: "⭐", number: "4.8", label: "Average Rating" },
              { icon: "🌍", number: "150+", label: "Destinations" },
            ].map((stat, i) => (
              <div
                className="tours-stat-card"
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  background: t.glassBg,
                  backdropFilter: "blur(10px)",
                  border: `1px solid ${t.glassBorder}`,
                  borderRadius: "16px",
                  transition: "all 0.3s ease",
                  boxShadow: darkMode
                    ? "none"
                    : "0 4px 16px rgba(102,126,234,0.08)",
                }}
              >
                <span
                  className="tours-stat-icon"
                  style={{ display: "block" }}
                >
                  {stat.icon}
                </span>

                <div>
                  <div
                    className="tours-stat-number"
                    style={{
                      fontWeight: "700",
                      color: t.text,
                      lineHeight: "1",
                      marginBottom: "4px",
                      transition: "color 0.4s",
                    }}
                  >
                    {stat.number}
                  </div>

                  <div
                    className="tours-stat-label"
                    style={{
                      color: t.textSub,
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                      transition: "color 0.4s",
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FILTERS & CONTROLS */}
      <section
        className="tours-controls-section"
        style={{ position: "relative", zIndex: 1 }}
      >
        <div
          className="tours-controls-box"
          style={{
            maxWidth: "1400px",
            margin: "0 auto",
            background: t.cardBg,
            backdropFilter: "blur(10px)",
            border: `1px solid ${t.cardBorder}`,
            borderRadius: "20px",
            boxShadow: darkMode
              ? "none"
              : "0 4px 20px rgba(0,0,0,0.06)",
            transition: "all 0.4s ease",
          }}
        >
          {/* FILTER BUTTONS */}
          <div
            className="tours-filters-wrap"
            style={{ marginBottom: "28px" }}
          >
            <h3
              style={{
                fontWeight: "600",
                color: t.labelText,
                marginBottom: "14px",
                textTransform: "uppercase",
                letterSpacing: "1px",
                transition: "color 0.4s",
              }}
              className="tours-filter-label"
            >
              Filter by:
            </h3>

            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              {filters.map((filter) => {
                const isActive = activeFilter === filter.id;

                return (
                  <button
                    key={filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    className="tours-filter-btn"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      background: isActive
                        ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                        : t.filterBg,
                      backdropFilter: "blur(10px)",
                      border: `2px solid ${
                        isActive ? "transparent" : t.filterBorder
                      }`,
                      borderRadius: "50px",
                      color: isActive ? "white" : t.filterText,
                      fontWeight: "600",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      transform: isActive ? "scale(1.05)" : "scale(1)",
                    }}
                  >
                    <span className="tours-filter-icon">
                      {filter.icon}
                    </span>

                    <span>{filter.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* SORT ROW */}
          <div
            className="tours-sort-row"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              flexWrap: "wrap",
            }}
          >
            <label
              style={{
                fontWeight: "600",
                color: t.labelText,
                textTransform: "uppercase",
                letterSpacing: "1px",
                transition: "color 0.4s",
              }}
              className="tours-filter-label"
            >
              Sort by:
            </label>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="tours-select"
              style={{
                background: t.selectBg,
                backdropFilter: "blur(10px)",
                border: `2px solid ${t.selectBorder}`,
                borderRadius: "12px",
                color: t.selectText,
                fontWeight: "500",
                cursor: "pointer",
                outline: "none",
                transition: "all 0.3s ease",
              }}
            >
              {sortOptions.map((option) => (
                <option
                  key={option.id}
                  value={option.id}
                  style={{ color: "#1f2937" }}
                >
                  {option.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* TOURS GRID */}
      <section
        className="tours-grid-section"
        style={{ position: "relative", zIndex: 1 }}
      >
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          <TourGrid
            filter={activeFilter}
            sortBy={sortBy}
            darkMode={darkMode}
          />
        </div>
      </section>

      {/* CTA BANNER */}
      <section
        className="tours-cta-section"
        style={{ position: "relative", zIndex: 1 }}
      >
        <div
          className="tours-cta-box"
          style={{
            maxWidth: "1000px",
            margin: "0 auto",
            background: t.cardBg,
            backdropFilter: "blur(10px)",
            border: `1px solid ${t.ctaBannerBorder}`,
            borderRadius: "24px",
            display: "flex",
            alignItems: "center",
            gap: "28px",
            flexWrap: "wrap",
            justifyContent: "space-between",
            boxShadow: darkMode
              ? "none"
              : "0 4px 24px rgba(102,126,234,0.1)",
            transition: "all 0.4s ease",
          }}
        >
          <div
            className="tours-cta-icon"
            style={{ animation: "pulse 2s ease-in-out infinite" }}
          >
            🎯
          </div>

          <div style={{ flex: 1, minWidth: "220px" }}>
            <h3
              className="tours-cta-title"
              style={{
                fontWeight: "700",
                color: t.text,
                marginBottom: "8px",
                transition: "color 0.4s",
              }}
            >
              Can't Find What You're Looking For?
            </h3>

            <p
              style={{
                color: t.textSub,
                margin: 0,
                transition: "color 0.4s",
              }}
              className="tours-cta-text"
            >
              Let us create a custom tour package just for you
            </p>
          </div>

          {/* WORKING CONTACT US LINK */}
          <Link
            to="/contact"
            className="tours-cta-btn"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              background:
                "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              border: "none",
              borderRadius: "12px",
              fontWeight: "600",
              cursor: "pointer",
              whiteSpace: "nowrap",
              transition: "all 0.3s ease",
              textDecoration: "none",
            }}
          >
            <span>Contact Us</span>
            <span>→</span>
          </Link>
        </div>
      </section>

      {/* RESPONSIVE STYLES */}
      <style>{`
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        /* DESKTOP */
        .tours-hero { padding: 120px 20px 80px; }
        .tours-title { font-size: 64px; }
        .tours-subtitle { font-size: 18px; }
        .tours-stat-card { padding: 20px 28px; }
        .tours-stat-icon { font-size: 30px; }
        .tours-stat-number { font-size: 24px; }
        .tours-stat-label { font-size: 12px; }
        .tours-controls-section { padding: 40px 20px; }
        .tours-controls-box { padding: 32px; }
        .tours-filter-label { font-size: 15px; }
        .tours-filter-btn { padding: 12px 22px; font-size: 15px; }
        .tours-filter-icon { font-size: 18px; }
        .tours-select { padding: 12px 20px; font-size: 15px; min-width: 200px; }
        .tours-grid-section { padding: 60px 20px 100px; }
        .tours-cta-section { padding: 0 20px 80px; }
        .tours-cta-box { padding: 48px 56px; }
        .tours-cta-icon { font-size: 60px; }
        .tours-cta-title { font-size: 24px; }
        .tours-cta-text { font-size: 16px; }
        .tours-cta-btn { padding: 16px 30px; font-size: 16px; }

        .tours-cta-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(102,126,234,0.35);
        }

        /* TABLET */
        @media (max-width: 1024px) {
          .tours-hero { padding: 110px 20px 60px; }
          .tours-title { font-size: 52px; }
          .tours-controls-box { padding: 28px; }
          .tours-cta-box { padding: 40px 44px; }
        }

        /* SMALL TABLET / LARGE MOBILE */
        @media (max-width: 768px) {
          .tours-hero { padding: 100px 20px 48px; }
          .tours-title { font-size: 38px; }
          .tours-subtitle {
            font-size: 16px;
            max-width: 100% !important;
          }

          .tours-stats { gap: 12px !important; }
          .tours-stat-card { padding: 16px 20px; }
          .tours-stat-icon { font-size: 26px; }
          .tours-stat-number { font-size: 20px; }
          .tours-stat-label { font-size: 11px; }

          .tours-controls-section { padding: 24px 16px; }
          .tours-controls-box {
            padding: 22px 20px;
            border-radius: 16px !important;
          }

          .tours-filter-label { font-size: 13px; }
          .tours-filter-btn { padding: 10px 16px; font-size: 14px; }
          .tours-filter-icon { font-size: 16px; }
          .tours-select { min-width: 100%; padding: 12px 16px; }

          .tours-sort-row {
            flex-direction: column;
            align-items: flex-start !important;
          }

          .tours-grid-section { padding: 40px 16px 80px; }

          .tours-cta-section { padding: 0 16px 60px; }

          .tours-cta-box {
            padding: 32px 24px;
            flex-direction: column;
            align-items: flex-start !important;
            text-align: left;
            border-radius: 18px !important;
          }

          .tours-cta-icon { font-size: 48px; }
          .tours-cta-title { font-size: 20px; }
          .tours-cta-text { font-size: 15px; }

          .tours-cta-btn {
            width: 100%;
            justify-content: center;
            padding: 14px;
            font-size: 15px;
            box-sizing: border-box;
          }
        }

        /* MOBILE */
        @media (max-width: 480px) {
          .tours-hero { padding: 88px 16px 36px; }
          .tours-title { font-size: 30px; }
          .tours-subtitle { font-size: 15px; }

          .tours-stats { gap: 10px !important; }
          .tours-stat-card {
            padding: 14px 16px;
            border-radius: 12px !important;
          }

          .tours-stat-icon { font-size: 22px; }
          .tours-stat-number { font-size: 18px; }
          .tours-stat-label { font-size: 10px; }

          .tours-controls-box {
            padding: 18px 16px;
            border-radius: 14px !important;
          }

          .tours-filter-btn { padding: 9px 14px; font-size: 13px; }
          .tours-filter-icon { font-size: 15px; }
          .tours-select { padding: 11px 14px; font-size: 14px; }

          .tours-grid-section { padding: 32px 14px 70px; }

          .tours-cta-box {
            padding: 26px 18px;
            border-radius: 16px !important;
          }

          .tours-cta-icon { font-size: 40px; }
          .tours-cta-title { font-size: 18px; }
          .tours-cta-text { font-size: 14px; }
          .tours-cta-btn { padding: 13px; font-size: 14px; }
        }

        /* TINY MOBILE */
        @media (max-width: 360px) {
          .tours-title { font-size: 26px; }
          .tours-subtitle { font-size: 14px; }
          .tours-stat-card { padding: 12px 13px; }
          .tours-stat-icon { font-size: 20px; }
          .tours-stat-number { font-size: 16px; }
          .tours-stat-label { font-size: 9px; }
          .tours-filter-btn { padding: 8px 12px; font-size: 12px; }
          .tours-cta-title { font-size: 16px; }
        }
      `}</style>
    </div>
  );
};

export default Tours;
