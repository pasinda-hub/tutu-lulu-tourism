
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Loader from "../components/common/Loader";
import {
  MapPin,
  Compass,
  Globe,
  Star,
  ArrowRight,
  Search,
  TrendingUp,
  Award,
  Users,
  Calendar,
  Mountain,
  Waves,
  Palmtree,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "https://tutu-lulu-api.onrender.com";

export default function HomePage({ darkMode = false }) {
  const navigate = useNavigate();

  // Always use the latest theme value from App.jsx
  const isDark = darkMode === true;

  const [tours, setTours] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [scrollY, setScrollY] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const fetchTours = async () => {
      try {
        setLoading(true);

        const res = await fetch(`${API_URL}/api/tours`);

        if (!res.ok) {
          throw new Error(`Tours request failed: ${res.status}`);
        }

        const data = await res.json();

        if (mounted) {
          setTours(Array.isArray(data) ? data : []);
        }
      } catch (error) {
        console.error("Error fetching tours:", error);

        if (mounted) {
          setTours([]);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    fetchTours();

    const handleScroll = () => setScrollY(window.scrollY);

    window.addEventListener("scroll", handleScroll);

    return () => {
      mounted = false;
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // ============================================
  // LOADING SCREEN
  // ============================================

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: isDark ? "#0a0a0a" : "#f0f4ff",
          color: isDark ? "#ffffff" : "#111827",
          transition: "background 0.4s ease, color 0.4s ease",
        }}
      >
        <Loader label="Discovering Sri Lanka..." />
      </div>
    );
  }

  // ============================================
  // CATEGORIES
  // ============================================

  const categories = [
    { id: "all", name: "All Tours", icon: Globe },
    { id: "mountain", name: "Mountain", icon: Mountain },
    { id: "beach", name: "Beach", icon: Waves },
    { id: "tropical", name: "Tropical", icon: Palmtree },
  ];

  // ============================================
  // FILTER TOURS
  // ============================================

  const filteredTours = tours.filter((tour) => {
    const title = String(
      tour.title || tour.destinations?.[0] || ""
    );

    const matchesSearch = title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      activeCategory === "all" ||
      String(tour.category || "").toLowerCase() ===
        activeCategory.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  // ============================================
  // FEATURES
  // ============================================

  const features = [
    {
      icon: Award,
      title: "Expert Guides",
      description: "Professional and certified tour guides",
      color: "#ff6b6b",
    },
    {
      icon: Star,
      title: "Best Prices",
      description: "Competitive rates and special offers",
      color: "#4ecdc4",
    },
    {
      icon: Users,
      title: "Group Tours",
      description: "Meet fellow travelers worldwide",
      color: "#ffe66d",
    },
    {
      icon: Calendar,
      title: "Flexible Booking",
      description: "Easy cancellation and rescheduling",
      color: "#a8e6cf",
    },
  ];

  // ============================================
  // THEME CONFIGURATION
  // ============================================

  const t = {
    bg: isDark ? "#0a0a0a" : "#f0f4ff",
    text: isDark ? "#ffffff" : "#111827",
    textSub: isDark ? "rgba(255,255,255,0.72)" : "#374151",
    textMuted: isDark ? "rgba(255,255,255,0.55)" : "#6b7280",

    cardBg: isDark
      ? "rgba(255,255,255,0.05)"
      : "rgba(255,255,255,0.82)",

    cardBorder: isDark
      ? "rgba(255,255,255,0.12)"
      : "rgba(0,0,0,0.08)",

    badge: isDark
      ? "rgba(25,25,35,0.88)"
      : "rgba(255,255,255,0.92)",

    badgeBorder: isDark
      ? "rgba(255,255,255,0.2)"
      : "rgba(102,126,234,0.3)",

    badgeText: isDark ? "#ffffff" : "#4f46e5",

    searchBg: "#ffffff",
    searchText: "#111827",

    floatingCard: "#ffffff",
    floatingText: "#111827",

    catBtnBg: isDark
      ? "rgba(255,255,255,0.05)"
      : "rgba(102,126,234,0.08)",

    catBtnBorder: isDark
      ? "rgba(255,255,255,0.12)"
      : "rgba(102,126,234,0.2)",

    catBtnText: isDark ? "#e5e7eb" : "#374151",

    tourImageBg: isDark
      ? "linear-gradient(135deg, rgba(102,126,234,0.3), rgba(118,75,162,0.3))"
      : "linear-gradient(135deg, rgba(102,126,234,0.15), rgba(118,75,162,0.2))",

    tourBadgeBg: "#ffffff",
    tourBadgeText: "#111827",

    ctaSecondaryBorder: isDark
      ? "rgba(255,255,255,0.3)"
      : "rgba(102,126,234,0.4)",

    ctaSecondaryText: isDark ? "#ffffff" : "#667eea",

    viewAllBg: isDark
      ? "rgba(255,255,255,0.1)"
      : "rgba(102,126,234,0.1)",

    viewAllBorder: isDark
      ? "rgba(255,255,255,0.2)"
      : "rgba(102,126,234,0.25)",

    viewAllText: isDark ? "#ffffff" : "#667eea",

    divider: isDark
      ? "rgba(255,255,255,0.28)"
      : "rgba(0,0,0,0.2)",
  };

  const bgShape1 = isDark
    ? "linear-gradient(135deg, #667eea, #764ba2)"
    : "linear-gradient(135deg, #667eea44, #764ba244)";

  const bgShape2 = isDark
    ? "linear-gradient(135deg, #f093fb, #f5576c)"
    : "linear-gradient(135deg, #f093fb44, #f5576c44)";

  const bgShape3 = isDark
    ? "linear-gradient(135deg, #4facfe, #00f2fe)"
    : "linear-gradient(135deg, #4facfe44, #00f2fe44)";

  return (
    <div
      className={isDark ? "home-page dark-theme" : "home-page light-theme"}
      style={{
        minHeight: "100vh",
        width: "100%",
        background: t.bg,
        color: t.text,
        position: "relative",
        overflow: "hidden",
        transition: "background 0.4s ease, color 0.4s ease",
      }}
    >
      {/* BACKGROUND AMBIENT SHAPES */}

      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          overflow: "hidden",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            position: "absolute",
            borderRadius: "50%",
            filter: "blur(100px)",
            opacity: isDark ? 0.25 : 0.2,
            width: "600px",
            height: "600px",
            background: bgShape1,
            top: "-200px",
            left: "-200px",
            animation: "rotate 20s linear infinite",
          }}
        />

        <div
          style={{
            position: "absolute",
            borderRadius: "50%",
            filter: "blur(100px)",
            opacity: isDark ? 0.25 : 0.2,
            width: "500px",
            height: "500px",
            background: bgShape2,
            bottom: "-150px",
            right: "-150px",
            animation: "rotate 25s linear infinite reverse",
          }}
        />

        <div
          style={{
            position: "absolute",
            borderRadius: "50%",
            filter: "blur(100px)",
            opacity: isDark ? 0.25 : 0.2,
            width: "400px",
            height: "400px",
            background: bgShape3,
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            animation: "rotate 30s linear infinite",
          }}
        />
      </div>

      {/* HERO SECTION */}

      <section
        className="hero-section"
        style={{
          position: "relative",
          zIndex: 1,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "120px 20px 80px",
          textAlign: "center",
        }}
      >
        <div className="hero-background" aria-hidden="true">
          <div className="hero-bg-image bg-image-1" />
          <div className="hero-bg-image bg-image-2" />
          <div className="hero-bg-image bg-image-3" />
          <div className="hero-bg-image bg-image-4" />

          <div
            className="hero-bg-overlay"
            style={{
              background: isDark
                ? "rgba(5, 7, 18, 0.42)"
                : "rgba(245, 247, 255, 0.35)",
            }}
          />
        </div>

        <div
          style={{
            width: "100%",
            maxWidth: "900px",
            position: "relative",
            zIndex: 2,
            transition: "transform 0.5s ease-out",
            transform: `translateY(${scrollY * 0.3}px)`,
          }}
        >
          {/* BADGE */}

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 20px",
              background: t.badge,
              backdropFilter: "blur(10px)",
              border: `1px solid ${t.badgeBorder}`,
              borderRadius: "50px",
              color: t.badgeText,
              fontSize: "14px",
              fontWeight: "600",
              marginBottom: "28px",
              animation: "fadeInUp 0.8s ease-out",
            }}
          >
            <TrendingUp size={16} />
            <span>Trusted by 5000+ travelers</span>
          </div>

          {/* TITLE */}

          <h1
            className="hero-title"
            style={{
              fontWeight: "800",
              color: t.text,
              margin: "0 0 20px",
              lineHeight: "1.1",
              animation: "fadeInUp 0.8s ease-out 0.2s backwards",
              fontFamily: "'Poppins', sans-serif",
              transition: "color 0.4s ease",
            }}
          >
            Discover Your Next{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, #0e36ea 0%, #7039a6 50%, #760a83 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                display: "inline-block",
              }}
            >
              Destination
            </span>
          </h1>

          <p
            className="hero-subtitle"
            style={{
              color: t.textSub,
              maxWidth: "660px",
              margin: "0 auto 40px",
              lineHeight: "1.6",
              animation: "fadeInUp 0.8s ease-out 0.4s backwards",
              transition: "color 0.4s ease",
            }}
          >
            Explore breathtaking destinations with expert guides and create
            unforgettable memories around the world
          </p>

          {/* SEARCH BAR */}

          <div
            className="search-bar"
            style={{
              display: "flex",
              alignItems: "center",
              background: t.searchBg,
              borderRadius: "16px",
              padding: "8px 8px 8px 20px",
              maxWidth: "700px",
              margin: "0 auto 40px",
              boxShadow: isDark
                ? "0 20px 60px rgba(0,0,0,0.35)"
                : "0 12px 40px rgba(102,126,234,0.22)",
              animation: "fadeInUp 0.8s ease-out 0.6s backwards",
            }}
          >
            <Search
              size={22}
              style={{
                color: "#9ca3af",
                marginRight: "12px",
                flexShrink: 0,
              }}
            />

            <input
              type="text"
              placeholder="Search destinations, tours..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                flex: 1,
                border: "none",
                outline: "none",
                minWidth: 0,
                fontSize: "15px",
                background: "transparent",
                color: t.searchText,
              }}
            />

            <button
              type="button"
              onClick={() => navigate("/tours")}
              className="search-btn"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "14px 24px",
                background:
                  "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                color: "white",
                border: "none",
                borderRadius: "12px",
                fontSize: "15px",
                fontWeight: "600",
                cursor: "pointer",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              Search
              <ArrowRight size={18} />
            </button>
          </div>

          {/* STATISTICS */}

          <div
            className="stats-row"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "32px",
              flexWrap: "wrap",
              animation: "fadeInUp 0.8s ease-out 0.8s backwards",
            }}
          >
            {[
              { number: "1k+", label: "Amazing Tours" },
              { number: "100+", label: "Destinations" },
              { number: "5K+", label: "Happy Travelers" },
            ].map((stat, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "32px",
                }}
              >
                <div style={{ textAlign: "center" }}>
                  <h3
                    style={{
                      fontSize: "32px",
                      fontWeight: "700",
                      color: t.text,
                      margin: "0 0 6px",
                      textShadow: isDark
                        ? "0 2px 10px rgba(0,0,0,0.45)"
                        : "0 1px 8px rgba(255,255,255,0.75)",
                    }}
                  >
                    {stat.number}
                  </h3>

                  <p
                    style={{
                      fontSize: "13px",
                      color: t.textSub,
                      margin: 0,
                      fontWeight: "600",
                    }}
                  >
                    {stat.label}
                  </p>
                </div>

                {i < 2 && (
                  <div
                    className="stat-divider"
                    style={{
                      width: "1px",
                      height: "44px",
                      background: t.divider,
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* FLOATING BADGES */}

        <div
          className="floating-cards"
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
          }}
        >
          {[
            {
              icon: <Compass size={22} color="#667eea" />,
              label: "Adventure Awaits",
              pos: { top: "18%", left: "6%" },
              anim: "float 6s ease-in-out infinite",
            },
            {
              icon: <MapPin size={22} color="#f093fb" />,
              label: "Global Tours",
              pos: { top: "62%", right: "8%" },
              anim: "float2 7s ease-in-out infinite",
            },
            {
              icon: <Star size={22} color="#4facfe" />,
              label: "Top Rated",
              pos: { bottom: "18%", left: "12%" },
              anim: "float3 8s ease-in-out infinite",
            },
          ].map((card, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                ...card.pos,
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "14px 20px",
                background: t.floatingCard,
                backdropFilter: "blur(10px)",
                borderRadius: "12px",
                boxShadow: isDark
                  ? "0 10px 30px rgba(0,0,0,0.35)"
                  : "0 8px 24px rgba(0,0,0,0.14)",
                fontSize: "13px",
                fontWeight: "600",
                color: t.floatingText,
                animation: card.anim,
              }}
            >
              {card.icon}
              <span>{card.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}

      <section className="home-section">
        <h2 className="section-title" style={{ color: t.text }}>
          Why Choose Us
        </h2>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div className="feature-card" key={index}>
              <div
                className="feature-icon"
                style={{
                  background: `linear-gradient(135deg, ${feature.color}, ${feature.color}dd)`,
                }}
              >
                <feature.icon size={26} color="white" />
              </div>

              <h3 style={{ color: t.text }}>{feature.title}</h3>

              <p style={{ color: t.textSub }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}

      <section className="home-section category-section">
        <h2 className="section-title" style={{ color: t.text }}>
          Explore by Category
        </h2>

        <div className="category-buttons">
          {categories.map((category) => {
            const isActive = activeCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                className={`category-button ${isActive ? "active" : ""}`}
                style={{
                  background: isActive
                    ? "linear-gradient(135deg, #667eea, #764ba2)"
                    : t.catBtnBg,
                  borderColor: isActive
                    ? "transparent"
                    : t.catBtnBorder,
                  color: isActive ? "#ffffff" : t.catBtnText,
                }}
              >
                <category.icon size={18} />
                {category.name}
              </button>
            );
          })}
        </div>
      </section>

      {/* POPULAR TOURS */}

      <section className="home-section tours-section">
        <div className="section-heading">
          <h2 className="section-title" style={{ color: t.text }}>
            Popular Tours
          </h2>

          <button
            type="button"
            onClick={() => navigate("/tours")}
            className="view-all-button"
            style={{
              background: t.viewAllBg,
              borderColor: t.viewAllBorder,
              color: t.viewAllText,
            }}
          >
            View All Tours
            <ArrowRight size={17} />
          </button>
        </div>

        <div className="tours-grid">
          {filteredTours.slice(0, 6).map((tour, index) => {
            const tourId = tour._id || tour.id || index;
            const title =
              tour.title ||
              tour.destinations?.[0] ||
              "Sri Lanka Tour";

            const price =
              tour.price ??
              tour.packages?.[0]?.pricePerDay ??
              0;

            return (
              <div
                key={tourId}
                className="tour-card"
                onClick={() => navigate(`/tours/${tourId}`)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    navigate(`/tours/${tourId}`);
                  }
                }}
                role="button"
                tabIndex={0}
              >
                <div
                  className="tour-image"
                  style={{ background: t.tourImageBg }}
                >
                  {tour.image ? (
                    <img src={tour.image} alt={title} />
                  ) : (
                    <MapPin size={44} color="#667eea" />
                  )}

                  <div className="tour-rating">
                    <Star size={13} fill="#ffd700" color="#ffd700" />
                    <span>4.8</span>
                  </div>
                </div>

                <div className="tour-content">
                  <h3 style={{ color: t.text }}>{title}</h3>

                  <div className="tour-footer">
                    <div>
                      <p style={{ color: t.textMuted }}>From</p>
                      <strong style={{ color: t.text }}>
                        ${price}
                      </strong>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/booking/${tourId}`);
                      }}
                      className="book-button"
                    >
                      Book Now
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredTours.length === 0 && (
          <div className="empty-state">
            <Search size={48} />
            <h3 style={{ color: t.text }}>No tours found</h3>
            <p style={{ color: t.textSub }}>
              Try searching for something else.
            </p>
          </div>
        )}
      </section>

      {/* CALL TO ACTION */}

      <section className="home-section cta-section">
        <div className="cta-box">
          <h2 style={{ color: t.text }}>
            Ready to Start Your Journey?
          </h2>

          <p style={{ color: t.textSub }}>
            Join thousands of travelers and create unforgettable memories.
          </p>

          <div className="cta-buttons">
            <button
              type="button"
              onClick={() => navigate("/tours")}
              className="primary-button"
            >
              Explore Tours
              <ArrowRight size={19} />
            </button>

            <button
              type="button"
              onClick={() => navigate("/login")}
              className="secondary-button"
              style={{
                color: t.ctaSecondaryText,
                borderColor: t.ctaSecondaryBorder,
              }}
            >
              Sign In
            </button>
          </div>
        </div>
      </section>

      {/* STYLES */}

      <style>{`
        .home-page {
          --home-card-bg: ${t.cardBg};
          --home-card-border: ${t.cardBorder};
          --home-text: ${t.text};
          --home-muted: ${t.textSub};
          transition: background 0.4s ease, color 0.4s ease;
        }

        .home-section {
          position: relative;
          z-index: 1;
          padding: 70px 20px;
          text-align: center;
        }

        .section-title {
          font-family: 'Poppins', sans-serif;
          font-size: 42px;
          font-weight: 700;
          margin: 0 0 40px;
        }

        .hero-background {
          position: absolute;
          inset: 0;
          z-index: 0;
          overflow: hidden;
          pointer-events: none;
        }

        .hero-bg-image {
          position: absolute;
          inset: -18px;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          filter: blur(0.5px) contrast(1.04);
          opacity: 0;
          transform: scale(1.06);
          animation: sriLankaTourismSlideshow 28s ease-in-out infinite;
          will-change: opacity, transform;
        }

        .bg-image-1 {
          background-image: url("/images/sigiriya.jpg");
          animation-delay: 0s;
        }

        .bg-image-2 {
          background-image: url("/images/ella.jpg");
          animation-delay: 7s;
        }

        .bg-image-3 {
          background-image: url("/images/mirissa.jpg");
          animation-delay: 14s;
        }

        .bg-image-4 {
          background-image: url("/images/nuwara-eliya.jpg");
          animation-delay: 21s;
        }

        .hero-bg-overlay {
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
        }

        .hero-title {
          font-size: 68px;
          text-shadow: 0 2px 18px rgba(0,0,0,0.25);
        }

        .hero-subtitle {
          font-size: 18px;
          font-weight: 600;
          text-shadow: 0 2px 14px rgba(0,0,0,0.35);
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
          gap: 24px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .feature-card {
          padding: 36px 24px;
          background: var(--home-card-bg);
          backdrop-filter: blur(10px);
          border: 1px solid var(--home-card-border);
          border-radius: 20px;
          transition: transform 0.3s ease, background 0.4s ease;
          box-shadow: ${isDark ? "none" : "0 4px 16px rgba(0,0,0,0.05)"};
          animation: fadeInUp 0.6s ease backwards;
        }

        .feature-card:hover,
        .tour-card:hover {
          transform: translateY(-7px);
        }

        .feature-icon {
          width: 68px;
          height: 68px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
        }

        .feature-card h3 {
          font-size: 20px;
          font-weight: 600;
          margin: 0 0 10px;
        }

        .feature-card p {
          font-size: 14px;
          line-height: 1.6;
          margin: 0;
        }

        .category-buttons {
          display: flex;
          gap: 12px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .category-button {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 22px;
          border: 2px solid;
          border-radius: 50px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .category-button:hover {
          transform: translateY(-3px);
        }

        .section-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: 1400px;
          margin: 0 auto 36px;
          flex-wrap: wrap;
          gap: 16px;
        }

        .section-heading .section-title {
          margin: 0;
        }

        .view-all-button {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          border: 1px solid;
          border-radius: 12px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
        }

        .tours-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 24px;
          max-width: 1400px;
          margin: 0 auto;
        }

        .tour-card {
          background: var(--home-card-bg);
          backdrop-filter: blur(10px);
          border: 1px solid var(--home-card-border);
          border-radius: 20px;
          overflow: hidden;
          cursor: pointer;
          transition: transform 0.3s ease, background 0.4s ease;
          box-shadow: ${isDark ? "none" : "0 4px 16px rgba(0,0,0,0.06)"};
          animation: fadeInUp 0.6s ease backwards;
        }

        .tour-image {
          position: relative;
          height: 220px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .tour-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .tour-rating {
          position: absolute;
          top: 14px;
          right: 14px;
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 7px 11px;
          background: white;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          color: #111827;
        }

        .tour-content {
          padding: 20px;
        }

        .tour-content h3 {
          font-size: 18px;
          font-weight: 600;
          margin: 0 0 16px;
        }

        .tour-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
        }

        .tour-footer p {
          font-size: 12px;
          margin: 0 0 3px;
        }

        .tour-footer strong {
          font-size: 24px;
        }

        .book-button,
        .primary-button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 12px 20px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          border: none;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.3s ease;
        }

        .book-button:hover,
        .primary-button:hover {
          transform: translateY(-3px);
        }

        .empty-state {
          text-align: center;
          padding: 80px 20px;
          opacity: 0.8;
        }

        .cta-section {
          padding-bottom: 100px;
        }

        .cta-box {
          max-width: 800px;
          margin: 0 auto;
          padding: 60px 40px;
          background: var(--home-card-bg);
          backdrop-filter: blur(10px);
          border: 1px solid var(--home-card-border);
          border-radius: 32px;
          box-shadow: ${isDark ? "none" : "0 8px 32px rgba(102,126,234,0.1)"};
        }

        .cta-box h2 {
          font-family: 'Poppins', sans-serif;
          font-size: 42px;
          font-weight: 700;
          margin: 0 0 14px;
        }

        .cta-box p {
          font-size: 17px;
          margin: 0 0 32px;
        }

        .cta-buttons {
          display: flex;
          gap: 14px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .primary-button {
          padding: 16px 32px;
          font-size: 17px;
        }

        .secondary-button {
          padding: 16px 32px;
          background: transparent;
          border: 2px solid;
          border-radius: 12px;
          font-size: 17px;
          font-weight: 600;
          cursor: pointer;
        }

        @keyframes sriLankaTourismSlideshow {
          0% { opacity: 0; transform: scale(1.06); }
          8% { opacity: 0.85; }
          25% { opacity: 0.85; transform: scale(1.14); }
          34% { opacity: 0; transform: scale(1.17); }
          100% { opacity: 0; }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }

        @keyframes float2 {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-15px) translateX(10px); }
        }

        @keyframes float3 {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-25px) translateX(-10px); }
        }

        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-bg-image {
            animation: none;
          }
          .bg-image-1 {
            opacity: 0.85;
          }
        }

        @media (max-width: 1024px) {
          .hero-title {
            font-size: 52px !important;
          }

          .section-title {
            font-size: 36px;
          }

          .cta-box h2 {
            font-size: 34px;
          }
        }

        @media (max-width: 768px) {
          .hero-section {
            min-height: auto !important;
            padding-top: 140px !important;
            padding-bottom: 60px !important;
          }

          .hero-title {
            font-size: 40px !important;
          }

          .hero-subtitle {
            font-size: 16px !important;
          }

          .section-title {
            font-size: 30px;
          }

          .cta-box h2 {
            font-size: 28px;
          }

          .cta-box {
            padding: 40px 24px;
          }

          .search-bar {
            flex-direction: column;
            gap: 10px;
            padding: 14px !important;
          }

          .search-bar input {
            width: 100%;
            text-align: center;
          }

          .search-btn {
            width: 100%;
            justify-content: center;
          }

          .stats-row {
            gap: 20px !important;
          }

          .stat-divider {
            display: none;
          }

          .tours-grid {
            grid-template-columns: 1fr;
            max-width: 480px;
          }

          .floating-cards {
            display: none;
          }

          .section-heading {
            align-items: flex-start;
          }
        }

        @media (max-width: 480px) {
          .hero-title {
            font-size: 32px !important;
          }

          .hero-subtitle {
            font-size: 15px !important;
          }

          .section-title {
            font-size: 26px;
          }

          .cta-box h2 {
            font-size: 24px;
          }

          .cta-box {
            padding: 32px 18px;
            border-radius: 20px;
          }

          .stats-row {
            gap: 16px !important;
          }

          .category-button {
            padding: 10px 16px;
            font-size: 14px;
          }
        }
      `}</style>
    </div>
  );
}
