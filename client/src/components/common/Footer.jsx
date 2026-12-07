export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.glowLine}></div>

      <div style={styles.container}>
        <h2 style={styles.logo}>Tutu Lulu Tourism</h2>
        <p style={styles.tagline}>Explore Sri Lanka with unforgettable journeys ✈️</p>

        <div style={styles.links}>
          <a href="/" style={styles.link}>Home</a>
          <a href="/tours" style={styles.link}>Tours</a>
          <a href="/contact" style={styles.link}>Contact</a>
          <a href="/about" style={styles.link}>About</a>
        </div>

        <p style={styles.email}>📩 info@tutululu.com</p>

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
    marginTop: "00px",
    background: "linear-gradient(180deg, #7b2cbf, #3a0ca3)",
    backdropFilter: "blur(12px)",
    color: "white",
    textAlign: "center",
    padding: "60px 20px 30px",
    position: "relative",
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
    background: "white",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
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
    transition: "0.3s",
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
    transition: "transform 0.3s ease",
  },
  copy: {
    fontSize: "12px",
    opacity: 0.6,
  },
};
