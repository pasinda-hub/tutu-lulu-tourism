import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ darkMode }) {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState("user");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) return setError("Please fill all fields");
    setError("");

    if (isLogin) {
      if (role === "admin" && email === "admin@example.com" && password === "123456") {
        localStorage.setItem("role", "admin");
        navigate("/admin");
      } else {
        localStorage.setItem("role", "user");
        navigate("/");
      }
    } else {
      alert("Account created! Please login.");
      setIsLogin(true);
    }
  };

  const t = {
    bg: darkMode ? "#0a0a0a" : "#f0f4ff",
    text: darkMode ? "white" : "#1f2937",
    textSub: darkMode ? "rgba(255,255,255,0.7)" : "#6b7280",
    cardBg: darkMode ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.75)",
    cardBorder: darkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)",
    inputBg: darkMode ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.9)",
    inputBorder: darkMode ? "rgba(255,255,255,0.2)" : "rgba(102,126,234,0.25)",
    inputText: darkMode ? "white" : "#1f2937",
    inputPlaceholder: darkMode ? "rgba(255,255,255,0.4)" : "#9ca3af",
    blobOpacity: darkMode ? 0.25 : 0.15,
  };

  return (
    <div style={styles.page(t)}>
      {/* Background Blobs */}
      <div style={styles.blob(t, 500, -150, -150, "20s")} />
      <div style={styles.blob(t, 400, "auto", "auto", "25s", true)} />
      <div style={styles.blob(t, 300, "40%", "30%", "30s")} />

      {/* Card */}
      <div style={styles.card(t)}>
        <h2 style={styles.title}>{isLogin ? "Welcome Back" : "Create Account"}</h2>
        <p style={styles.subtitle(t)}>
          {isLogin ? "Login to continue your journey ✈️" : "Join us and explore the world 🌍"}
        </p>

        {error && <div style={styles.error}>{error}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <input type="email" placeholder="Email Address" value={email}
            onChange={(e) => setEmail(e.target.value)} style={styles.input(t)} />

          <input type="password" placeholder="Password" value={password}
            onChange={(e) => setPassword(e.target.value)} style={styles.input(t)} />

          <select value={role} onChange={(e) => setRole(e.target.value)} style={styles.input(t)}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          <button type="submit" style={styles.button}>
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        <p style={styles.switchText(t)}>
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <span onClick={() => setIsLogin(!isLogin)} style={styles.switchLink}>
            {isLogin ? " Sign Up" : " Login"}
          </span>
        </p>
      </div>

      <style>{`
        @keyframes rotate { from {transform:rotate(0)} to {transform:rotate(360deg)} }
        input::placeholder { color: ${t.inputPlaceholder}; }
      `}</style>
    </div>
  );
}

/* ========== STYLES ========== */

const styles = {
  page: (t) => ({
    minHeight: "100vh",
    padding: "20px",
    background: t.bg,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
  }),

  blob: (t, size, top, left, speed, reverse) => ({
    position: "absolute",
    width: size,
    height: size,
    top,
    left,
    borderRadius: "50%",
    filter: "blur(120px)",
    opacity: t.blobOpacity,
    background: "linear-gradient(135deg,#667eea,#764ba2)",
    animation: `rotate ${speed} linear infinite ${reverse ? "reverse" : ""}`,
  }),

  card: (t) => ({
    width: "100%",
    maxWidth: "420px",
    padding: "clamp(20px, 5vw, 40px)",
    borderRadius: "20px",
    background: t.cardBg,
    backdropFilter: "blur(15px)",
    border: `1px solid ${t.cardBorder}`,
    color: t.text,
    textAlign: "center",
    zIndex: 2,
  }),

  title: { fontSize: "clamp(22px, 5vw, 28px)", fontWeight: 700 },
  subtitle: (t) => ({ fontSize: "14px", color: t.textSub, marginBottom: "20px" }),

  form: { display: "flex", flexDirection: "column", gap: "14px" },

  input: (t) => ({
    padding: "12px 16px",
    borderRadius: "10px",
    fontSize: "15px",
    border: `1px solid ${t.inputBorder}`,
    background: t.inputBg,
    color: t.inputText,
    outline: "none",
  }),

  button: {
    padding: "12px",
    borderRadius: "12px",
    fontSize: "16px",
    border: "none",
    fontWeight: 600,
    cursor: "pointer",
    background: "linear-gradient(135deg,#667eea,#764ba2)",
    color: "white",
  },

  error: {
    color: "#fff",
    background: "rgba(255,107,107,0.2)",
    border: "1px solid rgba(255,107,107,0.4)",
    borderRadius: "8px",
    padding: "10px",
    fontSize: "14px",
  },

  switchText: (t) => ({ marginTop: "18px", fontSize: "14px", color: t.textSub }),
  switchLink: { color: "#667eea", cursor: "pointer", fontWeight: 600 },
};



