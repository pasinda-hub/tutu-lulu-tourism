import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Header.css";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/booking", label: "Booking" },
  { to: "/tours", label: "Tours" },
  { to: "/destinations", label: "Destinations" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact Us" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [imgError, setImgError] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isActive = (path) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar-inner">
        <Link to="/" className="tutu-logo" aria-label="Tutu Lulu Home" onClick={closeMenu}>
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

        <nav className="desktop-nav" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`nav-link ${isActive(item.to) ? "active" : ""}`}
            >
              {item.label}
            </Link>
          ))}

          <Link
            to="/login"
            className={`login-btn ${isActive("/login") ? "active" : ""}`}
          >
            Login
          </Link>
        </nav>

        <button
          type="button"
          className={`hamburger-btn ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>
      </div>

      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <div className="mobile-menu-inner">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={closeMenu}
              className={`mobile-nav-link ${isActive(item.to) ? "active" : ""}`}
            >
              {item.label}
            </Link>
          ))}

          <Link to="/login" onClick={closeMenu} className="mobile-login-btn">
            Login
          </Link>
        </div>
      </div>
    </header>
  );
}