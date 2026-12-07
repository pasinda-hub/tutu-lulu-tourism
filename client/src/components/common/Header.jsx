import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Header({ darkMode, setDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const location = useLocation();

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const navLinks = [
    { to: "/", name: "Home" },
    { to: "/booking", name: "Booking" },
    { to: "/tours", name: "Tours" },
    { to: "/about", name: "About Us" },
    { to: "/contact", name: "Contact Us" },
  ];

  const styles = {
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "25px 30px",
      // 🔮 FIXED: Back to your exact original purple gradient permanently!
      background: "linear-gradient(90deg, #d33bad, #7b2cbf)",
      color: "white",
      position: "sticky",
      top: 0,
      zIndex: 1000,
      transition: "background 0.3s ease",
    },
    logo: {
      fontSize: "20px",
      fontWeight: "bold",
      color: "white",
    },
    menuIcon: {
      fontSize: "26px",
      cursor: "pointer",
      display: isMobile ? "block" : "none",
      color: "white",
    },
    nav: {
      display: isMobile ? (menuOpen ? "flex" : "none") : "flex",
      gap: "20px",
      alignItems: "center",
      ...(isMobile && menuOpen
        ? {
            flexDirection: "column",
            position: "absolute",
            top: "70px",
            right: "20px",
            background: "linear-gradient(180deg, #7b2cbf, #3a0ca3)",
            padding: "15px",
            borderRadius: "8px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          }
        : {}),
    },
    link: (isActive) => ({
      color: "white",
      textDecoration: "none",
      fontWeight: isActive ? "700" : "500",
      padding: "4px 0",
      transition: "opacity 0.2s",
      borderBottom: isActive ? "2px solid white" : "2px solid transparent",
      paddingBottom: "4px",
    }),
    loginBtn: {
      backgroundColor: darkMode ? "#4d6aeeff" : "white",
      color: darkMode ? "white" : "#111",
      padding: "6px 16px",
      borderRadius: "7px",
      textDecoration: "none",
      fontWeight: "600",
      border: darkMode ? "2px solid #ffffffff" : "none",
      transition: "background 0.3s, color 0.3s",
    },
    themeBtn: {
      background: darkMode ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.2)",
      border: "1px solid white",
      color: "white",
      padding: "6px 14px",
      borderRadius: "20px",
      cursor: "pointer",
      fontSize: "14px",
      display: "flex",
      alignItems: "center",
      gap: "6px",
      transition: "all 0.3s ease",
      fontWeight: "500",
    },
  };

  return (
    <header style={styles.header}>
      <div style={styles.logo}>🌴 Tutu Lulu Tourism</div>

      {/* Mobile Menu Icon */}
      <div style={styles.menuIcon} onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? "✕" : "☰"}
      </div>

      <nav style={styles.nav}>
        {navLinks.map((link) => {
          const isActive =
            link.to === "/"
              ? location.pathname === "/"
              : location.pathname.startsWith(link.to);

          return (
            <Link
              key={link.to}
              to={link.to}
              style={styles.link(isActive)}
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </Link>
          );
        })}

        {/* 🌗 Theme Toggle Button */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          style={styles.themeBtn}
        >
          {darkMode ? "🌙 Dark" : "☀️ Light"}
        </button>

        <Link to="/login" style={styles.loginBtn} onClick={() => setMenuOpen(false)}>
          Login
        </Link>
      </nav>
    </header>
  );
}