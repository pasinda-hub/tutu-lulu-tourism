import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu when route changes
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
          boxShadow: scrolled ? "0 2px 16px rgba(0,0,0,0.25)" : "none",
          transition: "box-shadow 0.3s ease",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 20px",
            height: "64px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <Link
            to="/"
            style={{
              fontSize: "20px",
              fontWeight: "bold",
              color: "white",
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              flexShrink: 0,
            }}
          >
            🌴 Tutu Lulu
          </Link>

          {/* Desktop Links */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "28px",
            }}
            className="desktop-nav"
          >
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                style={{
                  color: "white",
                  textDecoration: "none",
                  fontWeight: isActive(link.to) ? "700" : "500",
                  fontSize: "15px",
                  borderBottom: isActive(link.to) ? "2px solid white" : "2px solid transparent",
                  paddingBottom: "4px",
                  transition: "border-color 0.3s, font-weight 0.3s",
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
                padding: "7px 18px",
                borderRadius: "6px",
                textDecoration: "none",
                fontWeight: "600",
                fontSize: "14px",
                marginLeft: "8px",
                transition: "opacity 0.3s",
              }}
            >
              Login
            </Link>
          </div>

          {/* Hamburger — mobile & tablet only */}
          <button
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
            }}
            aria-label="Toggle menu"
          >
            <span
              style={{
                display: "block",
                width: "24px",
                height: "2px",
                background: "white",
                borderRadius: "2px",
                transition: "transform 0.3s, opacity 0.3s",
                transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none",
              }}
            />
            <span
              style={{
                display: "block",
                width: "24px",
                height: "2px",
                background: "white",
                borderRadius: "2px",
                transition: "opacity 0.3s",
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              style={{
                display: "block",
                width: "24px",
                height: "2px",
                background: "white",
                borderRadius: "2px",
                transition: "transform 0.3s, opacity 0.3s",
                transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none",
              }}
            />
          </button>
        </div>

        {/* Mobile / Tablet Dropdown Menu */}
        <div
          className="mobile-menu"
          style={{
            maxHeight: menuOpen ? "400px" : "0",
            overflow: "hidden",
            transition: "max-height 0.35s ease",
            background: "linear-gradient(180deg, #7b2cbf, #3a0ca3)",
          }}
        >
          <div style={{ padding: menuOpen ? "12px 20px 20px" : "0 20px", transition: "padding 0.3s" }}>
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
                  borderLeft: isActive(link.to) ? "3px solid white" : "3px solid transparent",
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
        /* Desktop: 769px+ — show links, hide hamburger */
        @media (min-width: 769px) {
          .desktop-nav { display: flex !important; }
          .hamburger-btn { display: none !important; }
          .mobile-menu { display: none !important; }
        }

        /* Tablet & Mobile: 768px and below — hide links, show hamburger */
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: flex !important; }
          .mobile-menu { display: block !important; }
        }

        /* Small mobile: tighten padding */
        @media (max-width: 400px) {
          .hamburger-btn { margin-left: auto; }
        }
      `}</style>
    </>
  );
};

export default Navbar;