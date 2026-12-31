import { Link } from "react-router-dom";

export default function Footer({ darkMode = false }) {
  const footerBg = darkMode
    ? "linear-gradient(180deg, #1b0a2c, #090312)"
    : "linear-gradient(180deg, #7b2cbf, #3a0ca3)";

  return (
    <footer
      style={{
        ...styles.footer,
        background: footerBg,
        borderTop: darkMode ? "1px solid rgba(255,255,255,0.1)" : "none",
      }}
    >
      <div style={styles.glowLine}></div>

      <div style={styles.container}>
        <h2 style={styles.logo}>Tutu Lulu Tourism</h2>
        <p style={styles.tagline}>Explore Sri Lanka with unforgettable journeys ✈️</p>

        <div style={styles.links}>
          <Link to="/" style={styles.link}>Home</Link>
          <Link to="/tours" style={styles.link}>Tours</Link>
          <Link to="/contact" style={styles.link}>Contact</Link>
          <Link to="/about" style={styles.link}>About</Link>
        </div>

        <p style={styles.email}>📩 mohantheliar@gmail.com</p>

        <div style={styles.socials}>
          <span style={styles.icon}>🌐</span>
          <span style={styles.icon}>📘</span>
          <span style={styles.icon}>📸</span>
        </div>

        <p style={styles.copy}>
          © {new Date().getFullYear()} Tutu Lulu Tourism | powered by Leister Software
        </p>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    marginTop: "0px",
    backdropFilter: "blur(12px)",
    color: "white",
    textAlign: "center",
    padding: "60px 20px 30px",
    position: "relative",
    transition: "background 0.3s ease",
  },
  glowLine: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "3px",
    background: "linear-gradient(90deg, #667eea, #f093fb, #4facfe)",
  },
  container: {
    maxWidth: "800px",
    margin: "0 auto",
  },
  logo: {
    fontSize: "24px",
    marginBottom: "10px",
  },
  tagline: {
    opacity: 0.8,
    marginBottom: "25px",
  },
  links: {
    display: "flex",
    justifyContent: "center",
    gap: "25px",
    flexWrap: "wrap",
    marginBottom: "20px",
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "14px",
    opacity: 0.85,
  },
  email: {
    marginBottom: "20px",
    fontSize: "14px",
    opacity: 0.8,
  },
  socials: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    marginBottom: "25px",
  },
  icon: {
    fontSize: "18px",
    cursor: "pointer",
  },
  copy: {
    fontSize: "12px",
    opacity: 0.6,
  },
};