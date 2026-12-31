import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "https://tutu-lulu-api.onrender.com";

export default function Contact({ darkMode }) {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;

    setSubmitting(true);
    setError("");
    setSubmitted(false);

    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to send message");
      }

      setSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      setError(err.message || "Could not reach server.");
    } finally {
      setSubmitting(false);
    }
  };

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
      <div style={styles.bgWrap}>
        <div style={styles.blob(t, "600px", "600px", "-200px", "-200px", "20s")} />
        <div style={styles.blob(t, "500px", "500px", "auto", "auto", "25s", true)} />
        <div style={styles.centerBlob(t)} />
      </div>

      <div style={styles.card(t)}>
        <h1 style={styles.title}>Contact Us</h1>
        <p style={styles.subtitle(t)}>We'd love to help you plan your perfect trip 🌴</p>

        {error && (
          <div
            style={{
              marginBottom: 16,
              padding: 12,
              borderRadius: 10,
              background: "rgba(245,87,108,0.2)",
              border: "1px solid rgba(245,87,108,0.5)",
            }}
          >
            {error}
          </div>
        )}

        {submitted && (
          <div
            style={{
              marginBottom: 16,
              padding: 12,
              borderRadius: 10,
              background: "rgba(72,187,120,0.2)",
              border: "1px solid rgba(72,187,120,0.5)",
            }}
          >
            Thanks! Your message has been received. We will reply to your email shortly.
          </div>
        )}

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            required
            placeholder="Your Name"
            value={formData.name}
            onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
            style={styles.input(t)}
          />
          <input
            type="email"
            required
            placeholder="Your Email"
            value={formData.email}
            onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
            style={styles.input(t)}
          />
          <textarea
            required
            placeholder="Your Message"
            value={formData.message}
            onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
            style={styles.textarea(t)}
          />

          <button type="submit" disabled={submitting} style={styles.button}>
            {submitting ? "Sending..." : "Send Message"}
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
  bgWrap: { position: "fixed", inset: 0, zIndex: 0, overflow: "hidden", pointerEvents: "none" },
  blob: (t, w, h, top, left, speed, reverse) => ({
    position: "absolute", width: w, height: h, top, left,
    right: left === "auto" ? "-150px" : "auto",
    bottom: top === "auto" ? "-150px" : "auto",
    borderRadius: "50%", filter: "blur(100px)", opacity: t.blobOpacity,
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    animation: `rotate ${speed} linear infinite ${reverse ? "reverse" : ""}`,
  }),
  centerBlob: (t) => ({
    position: "absolute", width: "400px", height: "400px", top: "50%", left: "50%",
    transform: "translate(-50%, -50%)", borderRadius: "50%", filter: "blur(100px)",
    opacity: t.blobOpacity, background: "linear-gradient(135deg, #4facfe, #00f2fe)",
    animation: "rotate 30s linear infinite",
  }),
  card: (t) => ({
    position: "relative", zIndex: 1, width: "100%", maxWidth: "600px",
    padding: "clamp(20px, 5vw, 40px)", borderRadius: "16px",
    background: t.cardBg, backdropFilter: "blur(12px)",
    border: `1px solid ${t.cardBorder}`, boxShadow: "0 8px 32px rgba(0,0,0,0.08)", textAlign: "center",
  }),
  title: { fontSize: "clamp(26px, 5vw, 36px)", fontWeight: "800", marginBottom: "10px" },
  subtitle: (t) => ({ fontSize: "clamp(14px, 3vw, 16px)", color: t.textSub, marginBottom: "24px" }),
  form: { display: "flex", flexDirection: "column", gap: "14px" },
  input: (t) => ({
    padding: "12px 16px", fontSize: "16px", borderRadius: "10px",
    border: `1px solid ${t.inputBorder}`, background: t.inputBg, color: t.inputText, outline: "none",
  }),
  textarea: (t) => ({
    padding: "12px 16px", fontSize: "16px", minHeight: "120px", borderRadius: "10px",
    resize: "vertical", border: `1px solid ${t.inputBorder}`, background: t.inputBg, color: t.inputText, outline: "none",
  }),
  button: {
    padding: "14px", fontSize: "16px", borderRadius: "12px", border: "none", cursor: "pointer",
    background: "linear-gradient(135deg, #667eea, #764ba2)", color: "white", fontWeight: "600",
  },
};