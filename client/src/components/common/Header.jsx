import { NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import logo from "../../assets/tutu-lulu-logo.png";
import "./Header.css";

export default function Header({ darkMode, setDarkMode }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navLinkClass = ({ isActive }) =>
    isActive ? "nav-link active" : "nav-link";

  return (
    <header style={styles.header}>
      <div style={styles.inner}>
        <Link
          to="/"
          className="tutu-logo"
          aria-label="Tutu & Lulu Tropical Tours and Travel Home"
        >
          <img
            src={logo}
            alt="Tutu & Lulu - Tropical Tours and Travel"
            className="tutu-logo-image"
          />
        </Link>

        <nav style={styles.nav} aria-label="Main navigation">
          <NavLink to="/" end className={navLinkClass} style={styles.link}>
            Home
          </NavLink>
          <NavLink to="/booking" className={navLinkClass} style={styles.link}>
            Booking
          </NavLink>
          <NavLink to="/tours" className={navLinkClass} style={styles.link}>
            Tours
          </NavLink>
          <NavLink to="/about" className={navLinkClass} style={styles.link}>
            About Us
          </NavLink>
          <NavLink to="/contact" className={navLinkClass} style={styles.link}>
            Contact Us
          </NavLink>
          {user?.role === "admin" && (
            <NavLink to="/admin" className={navLinkClass} style={styles.link}>
              Admin
            </NavLink>
          )}
        </nav>

        <div style={styles.actions}>
          <button
            type="button"
            onClick={() => setDarkMode((prev) => !prev)}
            style={styles.themeBtn}
          >
            {darkMode ? "🌙 Dark" : "☀️ Light"}
          </button>

          {user ? (
            <button
              type="button"
              onClick={handleLogout}
              style={styles.authBtn}
            >
              Logout
            </button>
          ) : (
            <Link to="/login" style={styles.authBtn}>
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

const styles = {
  header: {
    position: "sticky",
    top: 0,
    zIndex: 1000,
    background: "linear-gradient(90deg, #b81da8 0%, #5b14a8 100%)",
    boxShadow: "0 6px 20px rgba(32, 9, 66, 0.25)",
  },
  inner: {
    maxWidth: 1280,
    margin: "0 auto",
    padding: "10px 24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
    flexWrap: "wrap",
  },
  nav: {
    display: "flex",
    alignItems: "center",
    gap: 20,
    flexWrap: "wrap",
  },
  link: {
    color: "#ffffff",
    textDecoration: "none",
    fontWeight: 600,
    fontSize: 15,
  },
  actions: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  themeBtn: {
    padding: "8px 14px",
    borderRadius: 999,
    border: "1px solid rgba(255, 255, 255, 0.45)",
    background: "rgba(255, 255, 255, 0.14)",
    color: "#ffffff",
    fontWeight: 700,
    cursor: "pointer",
  },
  authBtn: {
    padding: "8px 18px",
    borderRadius: 10,
    border: "none",
    background: "#ffffff",
    color: "#1f2937",
    fontWeight: 700,
    textDecoration: "none",
    cursor: "pointer",
  },
};