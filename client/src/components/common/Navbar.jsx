import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Header.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [imgError, setImgError] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const links = [
    { to: "/", name: "Home" },
    { to: "/booking", name: "Booking" },
    { to: "/tours", name: "Tours" },
    { to: "/destinations", name: "Destinations" },
    { to: "/about", name: "About Us" },
    { to: "/contact", name: "Contact Us" },
  ];

  const isActive = (path) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          zIndex: 1000,
          background: "linear-gradient(90deg, #d33bad, #7b2cbf)",
          boxShadow: scrolled ? "0 4px 18px rgba(0,0,0,0.28)" : "none",
          transition: "box-shadow 0.3s ease",
        }}
      >
        <div
          className="navbar-inner"
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 clamp(12px, 2.5vw, 24px)",
            height: "84px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "14px",
          }}
        >
          {/* Responsive Animated Logo */}
          <Link
            to="/"
            className="tutu-logo"
            aria-label="Tutu Lulu Home"
          >
            {!imgError ? (
              <img
                src="/tutu-lulu-logo.png"
                alt="Tutu Lulu"
                onError={() => setImgError(true)}
                className="tutu-logo-image"
                decoding="async"
              />
            ) : (
              <span className="tutu-logo-fallback">🌴 Tutu Lulu</span>
            )}
          </Link>

          {/* Desktop Links */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "clamp(14px, 2vw, 28px)",
            }}
            className="desktop-nav"
          >
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={isActive(link.to) ? "nav-link active" : "nav-link"}
                style={{
                  color: "white",
                  textDecoration: "none",
                  fontWeight: isActive(link.to) ? "700" : "500",
                  fontSize: "15.5px",
                  borderBottom: isActive(link.to)
                    ? "2px solid white"
                    : "2px solid transparent",
                  paddingBottom: "4px",
                  transition: "border-color 0.3s, font-weight 0.3s",
                  whiteSpace: "nowrap",
                }}
              >
                {link.name}
              </Link>
            ))}

            <Link
              to="/login"
              style={{
                backgroundColor: "white",
                color: "#111",
                padding: "8px 20px",
                borderRadius: "7px",
                textDecoration: "none",
                fontWeight: "600",
                fontSize: "14.5px",
                marginLeft: "4px",
                transition: "opacity 0.3s",
                whiteSpace: "nowrap",
              }}
            >
              Login
            </Link>
          </div>

          {/* Hamburger — mobile & tablet only */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="hamburger-btn"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              display: "none",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: "5px",
              padding: "6px",
              borderRadius: "6px",
              flexShrink: 0,
            }}
            aria-label="Toggle menu"
          >
            <span
              style={{
                display: "block",
                width: "26px",
                height: "2.5px",
                background: "white",
                borderRadius: "2px",
                transition: "transform 0.3s, opacity 0.3s",
                transform: menuOpen
                  ? "rotate(45deg) translate(5px, 5px)"
                  : "none",
              }}
            />
            <span
              style={{
                display: "block",
                width: "26px",
                height: "2.5px",
                background: "white",
                borderRadius: "2px",
                transition: "opacity 0.3s",
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              style={{
                display: "block",
                width: "26px",
                height: "2.5px",
                background: "white",
                borderRadius: "2px",
                transition: "transform 0.3s, opacity 0.3s",
                transform: menuOpen
                  ? "rotate(-45deg) translate(5px, -5px)"
                  : "none",
              }}
            />
          </button>
        </div>

        {/* Mobile / Tablet Dropdown Menu */}
        <div
          className="mobile-menu"
          style={{
            maxHeight: menuOpen ? "420px" : "0",
            overflow: "hidden",
            transition: "max-height 0.35s ease",
            background: "linear-gradient(180deg, #7b2cbf, #3a0ca3)",
          }}
        >
          <div
            style={{
              padding: menuOpen ? "12px 20px 20px" : "0 20px",
              transition: "padding 0.3s",
            }}
          >
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                style={{
                  display: "block",
                  color: "white",
                  textDecoration: "none",
                  fontWeight: isActive(link.to) ? "700" : "500",
                  fontSize: "16px",
                  padding: "11px 0",
                  borderBottom: "1px solid rgba(255,255,255,0.15)",
                  borderLeft: isActive(link.to)
                    ? "3px solid white"
                    : "3px solid transparent",
                  paddingLeft: isActive(link.to) ? "10px" : "0",
                  transition: "border-color 0.3s, padding-left 0.3s",
                }}
              >
                {link.name}
              </Link>
            ))}

            <Link
              to="/login"
              style={{
                display: "block",
                marginTop: "14px",
                textAlign: "center",
                backgroundColor: "white",
                color: "#111",
                padding: "10px",
                borderRadius: "8px",
                textDecoration: "none",
                fontWeight: "600",
                fontSize: "15px",
              }}
            >
              Login
            </Link>
          </div>
        </div>
      </nav>

      {/* Responsive rules */}
      <style>{`
        @media (min-width: 769px) {
          .desktop-nav { display: flex !important; }
          .hamburger-btn { display: none !important; }
          .mobile-menu { display: none !important; }
        }

        @media (max-width: 768px) {
          .navbar-inner { height: 72px !important; }
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: flex !important; }
          .mobile-menu { display: block !important; }
        }

        @media (max-width: 400px) {
          .hamburger-btn { margin-left: auto; }
        }
      `}</style>
    </>
  );
};

export default Navbar;