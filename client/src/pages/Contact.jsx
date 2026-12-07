export default function Contact({ darkMode }) {
  const t = {
    bg: darkMode ? "#0a0a0a" : "#f0f4ff",
    text: darkMode ? "white" : "#1f2937",
    textSub: darkMode ? "rgba(255,255,255,0.7)" : "#6b7280",
    cardBg: darkMode ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.7)",
    cardBorder: darkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)",
    inputBg: darkMode ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.9)",
    inputBorder: darkMode ? "rgba(255,255,255,0.2)" : "rgba(102,126,234,0.25)",
    inputText: darkMode ? "white" : "#1f2937",
    inputPlaceholder: darkMode ? "rgba(255,255,255,0.4)" : "#9ca3af",
    blobOpacity: darkMode ? 0.3 : 0.2,
  };

  return (
    <div style={styles.page(t)}>
      {/* Animated Background */}
      <div style={styles.bgWrap}>
        <div style={styles.blob(t, "600px", "600px", "-200px", "-200px", "20s")} />
        <div style={styles.blob(t, "500px", "500px", "auto", "auto", "25s", true)} />
        <div style={styles.centerBlob(t)} />
      </div>

      {/* Content */}
      <div style={styles.card(t)}>
        <h1 style={styles.title}>Contact Us</h1>
        <p style={styles.subtitle(t)}>We'd love to help you plan your perfect trip 🌴</p>

        <form style={styles.form}>
          <input type="text" placeholder="Your Name" style={styles.input(t)} />
          <input type="email" placeholder="Your Email" style={styles.input(t)} />
          <textarea placeholder="Your Message" style={styles.textarea(t)} />

          <button type="submit" style={styles.button}>
            Send Message
          </button>
        </form>
      </div>

      <style>{`
        @keyframes rotate { from { transform: rotate(0deg);} to { transform: rotate(360deg);} }
        input::placeholder, textarea::placeholder { color: ${t.inputPlaceholder}; }
      `}</style>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  page: (t) => ({
    minHeight: "100vh",
    padding: "20px",
    background: t.bg,
    color: t.text,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
    transition: "background 0.4s ease",
  }),

  bgWrap: {
    position: "fixed",
    inset: 0,
    zIndex: 0,
    overflow: "hidden",
  },

  blob: (t, w, h, top, left, speed, reverse) => ({
    position: "absolute",
    width: w,
    height: h,
    top,
    left,
    right: left === "auto" ? "-150px" : "auto",
    bottom: top === "auto" ? "-150px" : "auto",
    borderRadius: "50%",
    filter: "blur(100px)",
    opacity: t.blobOpacity,
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    animation: `rotate ${speed} linear infinite ${reverse ? "reverse" : ""}`,
  }),

  centerBlob: (t) => ({
    position: "absolute",
    width: "400px",
    height: "400px",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    borderRadius: "50%",
    filter: "blur(100px)",
    opacity: t.blobOpacity,
    background: "linear-gradient(135deg, #4facfe, #00f2fe)",
    animation: "rotate 30s linear infinite",
  }),

  card: (t) => ({
    position: "relative",
    zIndex: 1,
    width: "100%",
    maxWidth: "600px",
    padding: "clamp(20px, 5vw, 40px)",
    borderRadius: "16px",
    background: t.cardBg,
    backdropFilter: "blur(12px)",
    border: `1px solid ${t.cardBorder}`,
    boxShadow: "0 8px 32px rgba(0,0,0,0.08)",
    textAlign: "center",
  }),

  title: {
    fontSize: "clamp(26px, 5vw, 36px)",
    fontWeight: "800",
    marginBottom: "10px",
  },

  subtitle: (t) => ({
    fontSize: "clamp(14px, 3vw, 16px)",
    color: t.textSub,
    marginBottom: "24px",
  }),

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },

  input: (t) => ({
    padding: "12px 16px",
    fontSize: "16px",
    borderRadius: "10px",
    border: `1px solid ${t.inputBorder}`,
    background: t.inputBg,
    color: t.inputText,
    outline: "none",
  }),

  textarea: (t) => ({
    padding: "12px 16px",
    fontSize: "16px",
    minHeight: "120px",
    borderRadius: "10px",
    resize: "vertical",
    border: `1px solid ${t.inputBorder}`,
    background: t.inputBg,
    color: t.inputText,
    outline: "none",
  }),

  button: {
    padding: "14px",
    fontSize: "16px",
    borderRadius: "12px",
    border: "none",
    cursor: "pointer",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    color: "white",
    fontWeight: "600",
  },
};
