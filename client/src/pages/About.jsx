import React from "react";

export default function About({ darkMode }) {
  // ─── THEME TOKENS ──────────────────────────────────────
  const t = {
    bg: darkMode ? "#0a0a0a" : "#f0f4ff",
    text: darkMode ? "white" : "#1f2937",
    textSub: darkMode ? "rgba(255,255,255,0.8)" : "#6b7280",
    textBody: darkMode ? "rgba(255,255,255,0.85)" : "#374151",
    cardBg: darkMode ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.7)",
    cardBorder: darkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)",
    listText: darkMode ? "rgba(255,255,255,0.85)" : "#374151",
    blobOpacity: darkMode ? 0.3 : 0.2,
  };

  const bgShape1 = darkMode
    ? "linear-gradient(135deg, #667eea, #764ba2)"
    : "linear-gradient(135deg, #667eea55, #764ba255)";
  const bgShape2 = darkMode
    ? "linear-gradient(135deg, #f093fb, #f5576c)"
    : "linear-gradient(135deg, #f093fb55, #f5576c55)";
  const bgShape3 = darkMode
    ? "linear-gradient(135deg, #4facfe, #00f2fe)"
    : "linear-gradient(135deg, #4facfe55, #00f2fe55)";

  return (
    <div style={{ minHeight: "100vh", background: t.bg, color: t.text, position: "relative", overflow: "hidden", paddingBottom: "80px", transition: "background 0.4s ease" }}>

      {/* ── Animated Background Blobs ── */}
      <div style={{ position: "fixed", inset: 0, zIndex: 0, overflow: "hidden" }}>
        <div style={{
          position: "absolute", borderRadius: "50%", filter: "blur(100px)", opacity: t.blobOpacity,
          width: "600px", height: "600px", background: bgShape1,
          top: "-200px", right: "-200px", animation: "rotate 20s linear infinite",
        }} />
        <div style={{
          position: "absolute", borderRadius: "50%", filter: "blur(100px)", opacity: t.blobOpacity,
          width: "500px", height: "500px", background: bgShape2,
          bottom: "-150px", left: "-150px", animation: "rotate 25s linear infinite reverse",
        }} />
        <div style={{
          position: "absolute", borderRadius: "50%", filter: "blur(100px)", opacity: t.blobOpacity,
          width: "400px", height: "400px", background: bgShape3,
          top: "40%", right: "30%", animation: "rotate 30s linear infinite",
        }} />
      </div>

      {/* ── Hero ── */}
      <section className="about-hero" style={{ position: "relative", zIndex: 1, textAlign: "center", padding: "120px 20px 60px", animation: "fadeInUp 0.6s ease-out" }}>
        <h1 className="about-title" style={{ fontWeight: "800", marginBottom: "20px", color: t.text, transition: "color 0.4s" }}>
          About <span style={{
            background: "linear-gradient(135deg, #667eea, #f093fb)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>Tutu Lulu Tourism</span>
        </h1>
        <p className="about-subtitle" style={{ color: t.textSub, maxWidth: "600px", margin: "auto", lineHeight: "1.6", transition: "color 0.4s" }}>
          Creating unforgettable travel experiences across Sri Lanka with passion,
          care, and local expertise.
        </p>
      </section>

      {/* ── Content ── */}
      <section style={{ position: "relative", zIndex: 1, maxWidth: "1100px", margin: "auto", padding: "40px 20px" }}>

        {/* Intro Card */}
        <div className="about-intro-card" style={{
          background: t.cardBg, backdropFilter: "blur(10px)", borderRadius: "20px",
          marginBottom: "40px",
          border: `1px solid ${t.cardBorder}`,
          boxShadow: darkMode ? "none" : "0 4px 20px rgba(0,0,0,0.06)",
          transition: "all 0.4s ease",
        }}>
          <p style={{ fontSize: "16px", lineHeight: "1.8", color: t.textBody, marginBottom: "15px", transition: "color 0.4s" }}>
            Welcome to <strong>Tutu Lulu Tourism</strong>! We are passionate about
            helping travelers discover the beauty, culture, and adventure of Sri Lanka.
            From golden beaches to misty mountains, we design journeys that turn
            moments into lifelong memories.
          </p>
          <p style={{ fontSize: "16px", lineHeight: "1.8", color: t.textBody, marginBottom: 0, transition: "color 0.4s" }}>
            Our mission is simple — make travel easy, enjoyable, and meaningful.
            Whether you're looking for relaxing holidays, thrilling adventures,
            or cultural journeys, our team is here to plan the perfect trip for you.
          </p>
        </div>

        {/* Two Cards Grid */}
        <div className="about-grid">
          {/* Why Travel With Us */}
          <div className="about-card" style={{
            background: t.cardBg, backdropFilter: "blur(10px)", borderRadius: "20px",
            border: `1px solid ${t.cardBorder}`,
            boxShadow: darkMode ? "none" : "0 4px 16px rgba(0,0,0,0.06)",
            transition: "all 0.4s ease",
          }}>
            <h3 style={{ marginBottom: "15px", fontSize: "20px", color: t.text, transition: "color 0.4s" }}>🌟 Why Travel With Us?</h3>
            <ul style={{ paddingLeft: "20px", lineHeight: "2.2", color: t.listText, margin: 0, transition: "color 0.4s" }}>
              <li>✔ Carefully designed tour packages</li>
              <li>✔ Friendly and experienced guides</li>
              <li>✔ Affordable pricing with great value</li>
              <li>✔ 24/7 customer support during your trip</li>
            </ul>
          </div>

          {/* Our Vision */}
          <div className="about-card" style={{
            background: t.cardBg, backdropFilter: "blur(10px)", borderRadius: "20px",
            border: `1px solid ${t.cardBorder}`,
            boxShadow: darkMode ? "none" : "0 4px 16px rgba(0,0,0,0.06)",
            transition: "all 0.4s ease",
          }}>
            <h3 style={{ marginBottom: "15px", fontSize: "20px", color: t.text, transition: "color 0.4s" }}>📍 Our Vision</h3>
            <p style={{ fontSize: "16px", lineHeight: "1.8", color: t.textBody, margin: 0, transition: "color 0.4s" }}>
              To become Sri Lanka's most trusted tourism partner by delivering
              memorable journeys that connect people with nature, history, and culture.
            </p>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="about-cta-section" style={{ position: "relative", zIndex: 1, textAlign: "center", marginTop: "60px", padding: "0 20px" }}>
        <div className="about-cta-box" style={{
          background: t.cardBg, backdropFilter: "blur(10px)", borderRadius: "20px",
          display: "inline-block",
          border: `1px solid ${t.cardBorder}`,
          boxShadow: darkMode ? "none" : "0 4px 20px rgba(102,126,234,0.1)",
          transition: "all 0.4s ease",
        }}>
          <h3 className="about-cta-title" style={{ marginBottom: "20px", color: t.text, transition: "color 0.4s" }}>
            Ready to explore Sri Lanka with us?
          </h3>
          <button style={{
            padding: "14px 30px", fontSize: "16px", fontWeight: "600",
            borderRadius: "12px", border: "none", cursor: "pointer",
            background: "linear-gradient(135deg, #667eea, #764ba2)",
            color: "white", animation: "pulse 2s infinite",
          }}>
            Plan Your Trip →
          </button>
        </div>
      </section>

      {/* ── Styles ── */}
      <style>{`
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        /* ── Desktop defaults ── */
        .about-title { font-size: 56px; }
        .about-subtitle { font-size: 18px; }
        .about-intro-card { padding: 40px; }
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }
        .about-card { padding: 30px; }
        .about-cta-box { padding: 48px 60px; }
        .about-cta-title { font-size: 24px; }

        /* ═══════════════════════════════════════════
           TABLET (max 1024px)
        ═══════════════════════════════════════════ */
        @media (max-width: 1024px) {
          .about-title { font-size: 48px; }
          .about-grid { gap: 20px; }
          .about-cta-box { padding: 40px 48px; }
        }

        /* ═══════════════════════════════════════════
           SMALL TABLET / LARGE MOBILE (max 768px)
        ═══════════════════════════════════════════ */
        @media (max-width: 768px) {
          .about-hero { padding: 100px 20px 40px !important; }
          .about-title { font-size: 38px; }
          .about-subtitle { font-size: 16px; max-width: 100% !important; }
          .about-intro-card { padding: 28px; }
          .about-grid { grid-template-columns: 1fr; gap: 18px; }
          .about-card { padding: 26px; }
          .about-cta-box { padding: 36px 28px; }
          .about-cta-title { font-size: 22px; }
        }

        /* ═══════════════════════════════════════════
           MOBILE (max 480px)
        ═══════════════════════════════════════════ */
        @media (max-width: 480px) {
          .about-hero { padding: 88px 16px 32px !important; }
          .about-title { font-size: 30px; }
          .about-subtitle { font-size: 15px; }
          .about-intro-card { padding: 22px 20px; border-radius: 16px !important; }
          .about-card { padding: 22px 20px; border-radius: 16px !important; }
          .about-cta-box { padding: 30px 20px; border-radius: 16px !important; }
          .about-cta-title { font-size: 20px; }
        }

        /* ═══════════════════════════════════════════
           TINY MOBILE (max 360px)
        ═══════════════════════════════════════════ */
        @media (max-width: 360px) {
          .about-title { font-size: 26px; }
          .about-subtitle { font-size: 14px; }
          .about-intro-card { padding: 18px 16px; }
          .about-card { padding: 18px 16px; }
          .about-cta-box { padding: 24px 16px; }
          .about-cta-title { font-size: 18px; }
        }
      `}</style>
    </div>
  );
}