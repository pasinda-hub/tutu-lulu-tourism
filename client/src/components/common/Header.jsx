
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../../assets/tutu-lulu-logo.png";
import "./Header.css";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/booking", label: "Booking" },
  { to: "/tours", label: "Tours" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact Us" },
];

export default function Header({ darkMode = false, setDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [imgError, setImgError] = useState(false);

  const { pathname } = useLocation();

  // Scroll shadow
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Close menu after navigation
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Close mobile menu on larger screens
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 1024) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const isActive = (path) =>
    path === "/" ? pathname === "/" : pathname.startsWith(path);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  // Toggle between light and dark themes
  const toggleTheme = () => {
    if (typeof setDarkMode === "function") {
      setDarkMode((prev) => !prev);
    }
  };

  // Display the CURRENT theme, not the theme to switch to
  const currentThemeLabel = darkMode ? "🌙 Dark" : "☀️ Light";
  const currentMobileThemeLabel = darkMode
    ? "🌙 Dark Mode"
    : "☀️ Light Mode";

  return (
    <header
      className={`site-navbar ${scrolled ? "scrolled" : ""} ${
        darkMode ? "dark-mode" : "light-mode"
      }`}
    >
      <div className="navbar-inner">

        {/* LOGO AND BRAND NAME */}
        <Link
          to="/"
          className="tutu-logo"
          aria-label="Tutu and Lulu Home"
          onClick={closeMenu}
        >
          {!imgError ? (
            <img
              src={logo}
              alt="Tutu & Lulu Symbol"
              className="tutu-logo-image"
              onError={() => setImgError(true)}
              decoding="async"
            />
          ) : (
            <span className="tutu-logo-fallback">🌍</span>
          )}

          <span className="tutu-brand-name">
            Tutu <span>&</span> Lulu
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="desktop-nav" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`nav-link ${
                isActive(item.to) ? "active" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}

          {/* THEME TOGGLE */}
          {typeof setDarkMode === "function" && (
            <button
              type="button"
              onClick={toggleTheme}
              className="theme-toggle-btn"
              aria-label={`Current theme: ${
                darkMode ? "dark" : "light"
              }. Switch to ${darkMode ? "light" : "dark"} mode`}
              aria-pressed={darkMode}
            >
              {currentThemeLabel}
            </button>
          )}

          {/* LOGIN */}
          <Link
            to="/login"
            className={`login-btn ${
              isActive("/login") ? "active" : ""
            }`}
          >
            Login
          </Link>
        </nav>

        {/* HAMBURGER BUTTON */}
        <button
          type="button"
          className={`hamburger-btn ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        id="mobile-navigation"
        className={`mobile-menu ${menuOpen ? "open" : ""}`}
      >
        <div className="mobile-menu-inner">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={closeMenu}
              className={`mobile-nav-link ${
                isActive(item.to) ? "active" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}

          {/* MOBILE THEME TOGGLE */}
          {typeof setDarkMode === "function" && (
            <button
              type="button"
              onClick={() => {
                toggleTheme();
                closeMenu();
              }}
              className="mobile-theme-btn"
              aria-pressed={darkMode}
            >
              {currentMobileThemeLabel}
            </button>
          )}

          {/* MOBILE LOGIN */}
          <Link
            to="/login"
            onClick={closeMenu}
            className="mobile-login-btn"
          >
            Login
          </Link>
        </div>
      </div>
    </header>
  );
}
