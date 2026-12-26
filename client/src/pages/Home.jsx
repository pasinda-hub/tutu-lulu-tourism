import Loader from "../components/common/Loader";



import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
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

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function HomePage({ darkMode }) {
  const navigate = useNavigate();
  const [tours, setTours] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    fetchTours();
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const fetchTours = async () => {
    try {
      const res = await fetch(`${API_URL}/api/tours`);
      if (!res.ok) throw new Error("Failed to fetch tours");
      const data = await res.json();
      setTours(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching tours data endpoint:", error);
      setTours([]);
    }
  };

  const categories = [
    { id: "all", name: "All Tours", icon: Globe },
    { id: "mountain", name: "Mountain", icon: Mountain },
    { id: "beach", name: "Beach", icon: Waves },
    { id: "tropical", name: "Tropical", icon: Palmtree },
  ];

  const filteredTours = tours.filter((tour) => {
    const title = tour.title || tour.destinations?.[0] || "";
    const matchesSearch = title.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      activeCategory === "all" ||
      (tour.category && tour.category.toLowerCase() === activeCategory.toLowerCase());

    return matchesSearch && matchesCategory;
  });

  const features = [
    { icon: Award, title: "Expert Guides", description: "Professional and certified tour guides", color: "#ff6b6b" },
    { icon: Star, title: "Best Prices", description: "Competitive rates and special offers", color: "#4ecdc4" },
    { icon: Users, title: "Group Tours", description: "Meet fellow travelers worldwide", color: "#ffe66d" },
    { icon: Calendar, title: "Flexible Booking", description: "Easy cancellation and rescheduling", color: "#a8e6cf" },
  ];

  // ─── THEME CONFIGURATION OBJECT ────────────────────────────
  const t = {
    bg: darkMode ? "#0a0a0a" : "#f0f4ff",
    text: darkMode ? "white" : "#1f2937",
    textSub: darkMode ? "rgba(255,255,255,0.7)" : "#6b7280",
    textMuted: darkMode ? "rgba(255,255,255,0.5)" : "#9ca3af",
    cardBg: darkMode ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.7)",
    cardBorder: darkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)",
    glassBg: darkMode ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.85)",
    glassBorder: darkMode ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.1)",
    badge: darkMode ? "rgba(255,255,255,0.1)" : "rgba(102,126,234,0.12)",
    badgeBorder: darkMode ? "rgba(255,255,255,0.2)" : "rgba(102,126,234,0.3)",
    badgeText: darkMode ? "white" : "#667eea",
    searchBg: darkMode ? "rgba(255,255,255,0.95)" : "white",
    searchText: "#1f2937",
    floatingCard: darkMode ? "rgba(255,255,255,0.9)" : "white",
    floatingText: "#1f2937",
    catBtnBg: darkMode ? "rgba(255,255,255,0.05)" : "rgba(102,126,234,0.08)",
    catBtnBorder: darkMode ? "rgba(255,255,255,0.1)" : "rgba(102,126,234,0.2)",
    catBtnText: darkMode ? "rgba(255,255,255,0.8)" : "#4b5563",
    tourImageBg: darkMode
      ? "linear-gradient(135deg, rgba(102,126,234,0.3), rgba(118,75,162,0.3))"
      : "linear-gradient(135deg, rgba(102,126,234,0.15), rgba(118,75,162,0.2))",
    tourBadgeBg: darkMode ? "rgba(255,255,255,0.95)" : "white",
    tourBadgeText: "#1f2937",
    ctaSecondaryBorder: darkMode ? "rgba(255,255,255,0.3)" : "rgba(102,126,234,0.4)",
    ctaSecondaryText: darkMode ? "white" : "#667eea",
    viewAllBg: darkMode ? "rgba(255,255,255,0.1)" : "rgba(102,126,234,0.1)",
    viewAllBorder: darkMode ? "rgba(255,255,255,0.2)" : "rgba(102,126,234,0.25)",
    viewAllText: darkMode ? "white" : "#667eea",
    divider: darkMode ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.15)",
  };

  const bgShape1 = darkMode ? "linear-gradient(135deg, #667eea, #764ba2)" : "linear-gradient(135deg, #667eea44, #764ba244)";
  const bgShape2 = darkMode ? "linear-gradient(135deg, #f093fb, #f5576c)" : "linear-gradient(135deg, #f093fb44, #f5576c44)";
  const bgShape3 = darkMode ? "linear-gradient(135deg, #4facfe, #00f2fe)" : "linear-gradient(135deg, #4facfe44, #00f2fe44)";

  return (
    <div style={{ minHeight: "100vh", background: t.bg, position: "relative", overflow: "hidden", transition: "background 0.4s ease, color 0.4s ease" }}>

      {/* ── BG AMBIENT BLURRED SHAPES ── */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, zIndex: 0, overflow: "hidden", pointerEvents: "none" }}>
        <div style={{ position: "absolute", borderRadius: "50%", filter: "blur(100px)", opacity: darkMode ? 0.25 : 0.2, width: "600px", height: "600px", background: bgShape1, top: "-200px", left: "-200px", animation: "rotate 20s linear infinite" }} />
        <div style={{ position: "absolute", borderRadius: "50%", filter: "blur(100px)", opacity: darkMode ? 0.25 : 0.2, width: "500px", height: "500px", background: bgShape2, bottom: "-150px", right: "-150px", animation: "rotate 25s linear infinite reverse" }} />
        <div style={{ position: "absolute", borderRadius: "50%", filter: "blur(100px)", opacity: darkMode ? 0.25 : 0.2, width: "400px", height: "400px", background: bgShape3, top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "rotate 30s linear infinite" }} />
      </div>

      {/* ── HERO BANNER SECTION ── */}
      <section className="hero-section" style={{
        position: "relative", zIndex: 1,
        minHeight: "100vh",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "120px 20px 80px", textAlign: "center",
      }}>
        {/* ANIMATED SRI LANKA TOURISM BACKGROUND */}
        <div className="hero-background" aria-hidden="true">
          <div className="hero-bg-image bg-image-1" />
          <div className="hero-bg-image bg-image-2" />
          <div className="hero-bg-image bg-image-3" />
          <div className="hero-bg-image bg-image-4" />
          <div
            className="hero-bg-overlay"
            style={{
              background: darkMode
                ? "rgba(5, 7, 18, 0.68)"
                : "rgba(245, 247, 255, 0.62)",
            }}
          />
        </div>

        <div style={{
          width: "100%",
          maxWidth: "900px",
          position: "relative",
          zIndex: 2,
          transition: "transform 0.5s ease-out",
          transform: `translateY(${scrollY * 0.3}px)`,
        }}>

          {/* Badge */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            padding: "10px 20px",
            background: t.badge, backdropFilter: "blur(10px)",
            border: `1px solid ${t.badgeBorder}`,
            borderRadius: "50px", color: t.badgeText,
            fontSize: "14px", fontWeight: "500", marginBottom: "28px",
            animation: "fadeInUp 0.8s ease-out",
          }}>
            <TrendingUp size={16} />
            <span>Trusted by 5000+ travelers</span>
          </div>

          {/* Title */}
          <h1 className="hero-title" style={{
            fontWeight: "800", color: t.text,
            margin: "0 0 20px", lineHeight: "1.1",
            animation: "fadeInUp 0.8s ease-out 0.2s backwards",
            fontFamily: "'Poppins', sans-serif",
            transition: "color 0.4s ease",
          }}>
            Discover Your Next
            <span style={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              backgroundClip: "text", display: "inline-block",
            }}> Destination</span>
          </h1>

          {/* Subtitle */}
          <p className="hero-subtitle" style={{
            color: t.textSub, maxWidth: "660px", margin: "0 auto 40px",
            lineHeight: "1.6",
            animation: "fadeInUp 0.8s ease-out 0.4s backwards",
            transition: "color 0.4s ease",
          }}>
            Explore breathtaking destinations with expert guides and create
            unforgettable memories around the world
          </p>

          {/* Search Input Filter Container */}
          <div className="search-bar" style={{
            display: "flex", alignItems: "center",
            background: t.searchBg, borderRadius: "16px",
            padding: "8px 8px 8px 20px",
            maxWidth: "700px", margin: "0 auto 40px",
            boxShadow: darkMode ? "0 20px 60px rgba(0,0,0,0.3)" : "0 12px 40px rgba(102,126,234,0.15)",
            animation: "fadeInUp 0.8s ease-out 0.6s backwards",
          }}>
            <Search size={22} style={{ color: "#9ca3af", marginRight: "12px", flexShrink: 0 }} />
            <input
              type="text"
              placeholder="Search destinations, tours..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                flex: 1, border: "none", outline: "none", minWidth: 0,
                fontSize: "15px", background: "transparent", color: t.searchText,
              }}
            />
            <button
              type="button"
              onClick={() => navigate("/tours")}
              className="search-btn"
              style={{
                display: "flex", alignItems: "center", gap: "6px",
                padding: "14px 24px",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                color: "white", border: "none", borderRadius: "12px",
                fontSize: "15px", fontWeight: "600", cursor: "pointer",
                whiteSpace: "nowrap", flexShrink: 0,
              }}
            >
              <span className="search-btn-text">Search</span>
              <ArrowRight size={18} />
            </button>
          </div>

          {/* Travel Metrics Layout */}
          <div className="stats-row" style={{
            display: "flex", alignItems: "center", justifyContent: "center",
            gap: "32px", flexWrap: "wrap",
            animation: "fadeInUp 0.8s ease-out 0.8s backwards",
          }}>
            {[
              { number: "1k+", label: "Amazing Tours" },
              { number: "100+", label: "Destinations" },
              { number: "5K+", label: "Happy Travelers" },
            ].map((stat, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "32px" }}>
                <div style={{ textAlign: "center" }}>
                  <h3 style={{ fontSize: "32px", fontWeight: "700", color: t.text, margin: "0 0 6px", transition: "color 0.4s" }}>{stat.number}</h3>
                  <p style={{ fontSize: "13px", color: t.textSub, margin: 0, transition: "color 0.4s" }}>{stat.label}</p>
                </div>
                {i < 2 && <div className="stat-divider" style={{ width: "1px", height: "44px", background: t.divider }} />}
              </div>
            ))}
          </div>
        </div>

        {/* Floating Badges */}
        <div className="floating-cards" style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, pointerEvents: "none" }}>
          {[
            { icon: <Compass size={22} style={{ color: "#667eea" }} />, label: "Adventure Awaits", pos: { top: "18%", left: "6%" }, anim: "float 6s ease-in-out infinite" },
            { icon: <MapPin size={22} style={{ color: "#f093fb" }} />, label: "Global Tours", pos: { top: "62%", right: "8%" }, anim: "float2 7s ease-in-out infinite" },
            { icon: <Star size={22} style={{ color: "#4facfe" }} />, label: "Top Rated", pos: { bottom: "18%", left: "12%" }, anim: "float3 8s ease-in-out infinite" },
          ].map((card, i) => (
            <div key={i} style={{
              position: "absolute", ...card.pos,
              display: "flex", alignItems: "center", gap: "10px",
              padding: "14px 20px",
              background: t.floatingCard, backdropFilter: "blur(10px)",
              borderRadius: "12px",
              boxShadow: darkMode ? "0 10px 30px rgba(0,0,0,0.3)" : "0 8px 24px rgba(0,0,0,0.1)",
              fontSize: "13px", fontWeight: "600", color: t.floatingText,
              animation: card.anim,
            }}>
              {card.icon}
              <span>{card.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES GRID SECTION ── */}
      <section style={{ position: "relative", zIndex: 1, padding: "80px 20px", textAlign: "center" }}>
        <h2 className="section-title" style={{ fontWeight: "700", color: t.text, marginBottom: "48px", fontFamily: "'Poppins', sans-serif", transition: "color 0.4s" }}>
          Why Choose Us
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: "24px", maxWidth: "1200px", margin: "0 auto" }}>
          {features.map((feature, index) => (
            <div key={index} style={{
              padding: "36px 24px",
              background: t.cardBg, backdropFilter: "blur(10px)",
              border: `1px solid ${t.cardBorder}`, borderRadius: "20px",
              transition: "all 0.3s ease",
              animation: `fadeInUp 0.6s ease-out ${index * 0.1}s backwards`,
              boxShadow: darkMode ? "none" : "0 4px 16px rgba(0,0,0,0.05)",
            }}>
              <div style={{
                width: "68px", height: "68px", borderRadius: "16px",
                display: "flex", alignItems: "center", justifyContent: "center",
                margin: "0 auto 20px",
                background: `linear-gradient(135deg, ${feature.color}, ${feature.color}dd)`,
              }}>
                <feature.icon size={26} color="white" />
              </div>
              <h3 style={{ fontSize: "20px", fontWeight: "600", color: t.text, marginBottom: "10px", transition: "color 0.4s" }}>{feature.title}</h3>
              <p style={{ fontSize: "14px", color: t.textSub, lineHeight: "1.6", margin: 0, transition: "color 0.4s" }}>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FILTER CATEGORIES BUTTON TAB ── */}
      <section style={{ position: "relative", zIndex: 1, padding: "40px 20px 60px", textAlign: "center" }}>
        <h2 className="section-title" style={{ fontWeight: "700", color: t.text, marginBottom: "36px", fontFamily: "'Poppins', sans-serif", transition: "color 0.4s" }}>
          Explore by Category
        </h2>
        <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap", maxWidth: "800px", margin: "0 auto" }}>
          {categories.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                style={{
                  display: "flex", alignItems: "center", gap: "8px",
                  padding: "12px 22px",
                  background: isActive ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" : t.catBtnBg,
                  backdropFilter: "blur(10px)",
                  border: `2px solid ${isActive ? "transparent" : t.catBtnBorder}`,
                  borderRadius: "50px",
                  color: isActive ? "white" : t.catBtnText,
                  fontSize: "15px", fontWeight: "600", cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              >
                <category.icon size={18} />
                {category.name}
              </button>
            );
          })}
        </div>
      </section>

      {/* ── POPULAR TOURS CARDS SECTION ── */}
      <section style={{ position: "relative", zIndex: 1, padding: "60px 20px 100px" }}>
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          maxWidth: "1400px", margin: "0 auto 36px", flexWrap: "wrap", gap: "16px",
        }}>
          <h2 className="section-title" style={{ fontWeight: "700", color: t.text, fontFamily: "'Poppins', sans-serif", transition: "color 0.4s", margin: 0 }}>
            Popular Tours
          </h2>
          <button
            type="button"
            onClick={() => navigate("/tours")}
            style={{
              display: "flex", alignItems: "center", gap: "8px",
              padding: "10px 20px",
              background: t.viewAllBg, backdropFilter: "blur(10px)",
              border: `1px solid ${t.viewAllBorder}`, borderRadius: "12px",
              color: t.viewAllText,
              fontSize: "15px", fontWeight: "600", cursor: "pointer",
              transition: "all 0.3s ease",
            }}
          >
            View All Tours
            <ArrowRight size={17} />
          </button>
        </div>

        <div className="tours-grid" style={{ display: "grid", gap: "24px", maxWidth: "1400px", margin: "0 auto" }}>
          {filteredTours.slice(0, 6).map((tour, index) => {
            const tourId = tour._id || index;
            const title = tour.title || tour.destinations?.[0] || "Sri Lanka Tour";
            const price = tour.price ?? tour.packages?.[0]?.pricePerDay ?? 0;

            return (
              <div
                key={tourId}
                onClick={() => navigate(`/tours/${tourId}`)}
                style={{
                  background: t.cardBg, backdropFilter: "blur(10px)",
                  border: `1px solid ${t.cardBorder}`, borderRadius: "20px",
                  overflow: "hidden", cursor: "pointer",
                  transition: "all 0.3s ease",
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s backwards`,
                  boxShadow: darkMode ? "none" : "0 4px 16px rgba(0,0,0,0.06)",
                }}
              >
                <div style={{ position: "relative", height: "220px", background: t.tourImageBg }}>
                  {tour.image ? (
                    <img
                      src={tour.image}
                      alt={title}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  ) : (
                    <div style={{
                      width: "100%", height: "100%",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: darkMode ? "white" : "#667eea"
                    }}>
                      <MapPin size={44} style={{ opacity: 0.3 }} />
                    </div>
                  )}

                  <div style={{
                    position: "absolute", top: "14px", right: "14px",
                    display: "flex", alignItems: "center", gap: "4px",
                    padding: "7px 11px", background: t.tourBadgeBg, borderRadius: "8px",
                    fontSize: "13px", fontWeight: "600", color: t.tourBadgeText,
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  }}>
                    <Star size={13} fill="#ffd700" color="#ffd700" />
                    <span>4.8</span>
                  </div>
                </div>

                <div style={{ padding: "20px" }}>
                  <h3 style={{ fontSize: "18px", fontWeight: "600", color: t.text, marginBottom: "16px", transition: "color 0.4s" }}>{title}</h3>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
                    <div>
                      <p style={{ fontSize: "12px", color: t.textMuted, margin: "0 0 3px" }}>From</p>
                      <p style={{ fontSize: "24px", fontWeight: "700", color: t.text, margin: 0, transition: "color 0.4s" }}>${price}</p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/booking/${tourId}`);
                      }}
                      style={{
                        display: "flex", alignItems: "center", gap: "6px",
                        padding: "10px 20px",
                        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                        color: "white", border: "none", borderRadius: "10px",
                        fontSize: "14px", fontWeight: "600", cursor: "pointer",
                      }}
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

        {/* Empty Search Fallback */}
        {filteredTours.length === 0 && (
          <div style={{ textAlign: "center", padding: "80px 20px", color: t.textMuted }}>
            <Search size={48} style={{ opacity: 0.3, marginBottom: "16px" }} />
            <h3 style={{ fontSize: "24px", color: t.text, marginBottom: "8px" }}>No tours found</h3>
            <p style={{ fontSize: "16px", color: t.textSub }}>Try searching for something else</p>
          </div>
        )}
      </section>

      {/* ── CALL TO ACTION SECTION ── */}
      <section style={{ position: "relative", zIndex: 1, padding: "60px 20px 100px", textAlign: "center" }}>
        <div className="cta-box" style={{
          maxWidth: "800px", margin: "0 auto",
          padding: "60px 40px",
          background: t.cardBg, backdropFilter: "blur(10px)",
          border: `1px solid ${t.cardBorder}`, borderRadius: "32px",
          boxShadow: darkMode ? "none" : "0 8px 32px rgba(102,126,234,0.1)",
        }}>
          <h2 className="cta-title" style={{ fontWeight: "700", color: t.text, marginBottom: "14px", fontFamily: "'Poppins', sans-serif", transition: "color 0.4s" }}>
            Ready to Start Your Journey?
          </h2>
          <p style={{ fontSize: "17px", color: t.textSub, marginBottom: "32px", transition: "color 0.4s" }}>
            Join thousands of travelers and create unforgettable memories
          </p>
          <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={() => navigate("/destinations")}
              style={{
                display: "flex", alignItems: "center", gap: "8px",
                padding: "16px 32px",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                color: "white", border: "none", borderRadius: "12px",
                fontSize: "17px", fontWeight: "600", cursor: "pointer",
              }}
            >
              Explore Tours
              <ArrowRight size={19} />
            </button>
            <button
              type="button"
              onClick={() => navigate("/login")}
              style={{
                padding: "16px 32px", background: "transparent",
                color: t.ctaSecondaryText,
                border: `2px solid ${t.ctaSecondaryBorder}`,
                borderRadius: "12px",
                fontSize: "17px", fontWeight: "600", cursor: "pointer",
                transition: "all 0.3s ease",
              }}
            >
              Sign In
            </button>
          </div>
        </div>
      </section>

      {/* ── RESPONSIVE MEDIA STYLES ── */}
      <style>{`
        /* Animated Sri Lankan tourism photos - hero section only */
        .hero-section {
          position: relative;
          isolation: isolate;
          overflow: hidden;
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
          filter: blur(2px);
          opacity: 0;
          transform: scale(1.08);
          animation: sriLankaTourismSlideshow 28s ease-in-out infinite;
          will-change: opacity, transform;
        }

        /* Add these four photos to client/public/images/ */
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
          backdrop-filter: blur(1px);
          -webkit-backdrop-filter: blur(1px);
        }

        @keyframes sriLankaTourismSlideshow {
          0% {
            opacity: 0;
            transform: scale(1.08);
          }
          8% {
            opacity: 0.58;
          }
          25% {
            opacity: 0.58;
            transform: scale(1.16);
          }
          34% {
            opacity: 0;
            transform: scale(1.19);
          }
          100% {
            opacity: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-bg-image {
            animation: none;
          }
          .bg-image-1 {
            opacity: 0.58;
          }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes float2 {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-15px) translateX(10px); }
        }
        @keyframes float3 {
          0%, 100% { transform: translateY(0px) translateX(0px); }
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

        .section-title { font-size: 42px; }
        .hero-title { font-size: 68px; }
        .hero-subtitle { font-size: 18px; }
        .search-btn-text { display: inline; }
        .stat-divider { display: block; }
        .cta-title { font-size: 42px; }

        .tours-grid { grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); }
        .floating-cards { display: block; }

        @media (max-width: 1024px) {
          .hero-title { font-size: 52px !important; }
          .section-title { font-size: 36px !important; }
          .cta-title { font-size: 34px !important; }
          .tours-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }

        @media (max-width: 768px) {
          .hero-section { padding-top: 140px !important; min-height: auto !important; padding-bottom: 60px !important; }
          .hero-title { font-size: 40px !important; }
          .hero-subtitle { font-size: 16px !important; }
          .section-title { font-size: 30px !important; }
          .cta-title { font-size: 28px !important; }
          .cta-box { padding: 40px 24px !important; }
          .search-bar { flex-direction: column; gap: 10px; padding: 14px !important; border-radius: 14px !important; }
          .search-bar input { width: 100%; text-align: center; font-size: 15px !important; }
          .search-btn { width: 100%; justify-content: center; padding: 14px !important; }
          .stats-row { gap: 20px !important; }
          .stat-divider { display: none !important; }
          .tours-grid { grid-template-columns: 1fr !important; max-width: 480px !important; margin-left: auto !important; margin-right: auto !important; }
          .floating-cards { display: none !important; }
        }

        @media (max-width: 480px) {
          .hero-section { padding-top: 130px !important; padding-bottom: 40px !important; }
          .hero-title { font-size: 32px !important; }
          .hero-subtitle { font-size: 15px !important; }
          .section-title { font-size: 26px !important; }
          .cta-title { font-size: 24px !important; }
          .cta-box { padding: 32px 18px !important; border-radius: 20px !important; }
          .search-btn { padding: 12px !important; font-size: 14px !important; }
          .search-btn-text { display: inline; }
          .stats-row { gap: 16px !important; }
        }
      `}</style>
    </div>
  );
}