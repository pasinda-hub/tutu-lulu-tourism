import { Link } from "react-router-dom";

const TRIPADVISOR_URL =
  "https://www.tripadvisor.com/Attraction_Review-g304138-d17652968-Reviews-Mohan_Suranga-Kandy_Kandy_District_Central_Province.html";

const OPERATOR_INFO = {
  businessName: "Mohan Suranga",
  email: "mohantheliar@gmail.com",
  phone: "+94 77 715 6678",
  phoneHref: "tel:+94777156678",
  experience: "Authorized driver for more than 10 years",
  vehicles: "Tuk tuk,SUV or AC van (depending on your preference)",
  operatorBio:
    "Discover Sri Lanka with a private driver and guide. My name is Mohan Suranga, I'm a professional driver (tuk tuk or AC van depending on your preference) and I am an authorized driver for more than 10 years. I will drive you through the most beautiful places of my country, some of them still hidden and unknown. I will do my best to make your trip enjoyable, and the best deal, the best deals, and the nicest experience. Feel free to take a look at my pictures and feedback, see you soon :)",
};

const DEFAULT_PROFILE = {
  brandName: "Tutu Lulu Tourism",
  welcome:
    "Welcome to Tutu Lulu Tourism! We are passionate about helping travelers discover the beauty, culture, and adventure of Sri Lanka. From golden beaches to misty mountains, we design journeys that turn moments into lifelong memories.",
  mission:
    "Our mission is simple — make travel easy, enjoyable, and meaningful. Whether you're looking for relaxing holidays, thrilling adventures, or cultural journeys, our team is here to plan the perfect trip for you.",
  vision:
    "To become Sri Lanka's most trusted tourism partner by delivering memorable journeys that connect people with nature, history, and culture.",
  whyTravelWithUs: [
    "Carefully designed tour packages",
    "Friendly and experienced guides",
    "Affordable pricing with great value",
    "24/7 customer support during your trip",
  ],
  leadName: OPERATOR_INFO.businessName,
  role: "Authorized Private Driver & Guide",
  baseLocation: "Kandy, Kandy District, Central Province, Sri Lanka",
  ratingSummary: OPERATOR_INFO.experience,
  team: [
    {
      name: OPERATOR_INFO.businessName,
      title: "Lead Guide & Authorized Driver (10+ Years)",
      focus: `Private tours via ${OPERATOR_INFO.vehicles}, hidden gems, and tailored deals`,
    },
    {
      name: "Field & Dispatch Team",
      title: "Operations & Support",
      focus: "Itinerary adjustments, booking follow-ups, 24/7 trip support",
    },
    {
      name: "Local Partner Guides",
      title: "Regional Specialists",
      focus: "Temple etiquette, wildlife viewpoints, photography stops",
    },
  ],
  featuredReviews: [
    {
      author: "Verified Guests",
      trip: "Kandy & Central Province",
      quote: "Feel free to take a look at my pictures and feedback on Tripadvisor, see you soon :)",
    },
  ],
};

export default function About({ darkMode = false, profile = DEFAULT_PROFILE }) {
  const t = {
    bg: darkMode
      ? "radial-gradient(circle at 20% 20%, #1a1a2e, #0a0a0a 65%)"
      : "linear-gradient(135deg, #e0e7ff, #f0f4ff)",
    text: darkMode ? "#f8fafc" : "#1f2937",
    textSub: darkMode ? "rgba(248,250,252,0.74)" : "#4b5563",
    cardBg: darkMode ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.78)",
    cardBorder: darkMode ? "rgba(255,255,255,0.12)" : "rgba(102,126,234,0.2)",
    accent: "#667eea",
    accentSoft: darkMode ? "rgba(102,126,234,0.18)" : "rgba(102,126,234,0.12)",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: t.bg,
        color: t.text,
        padding: "104px 24px 72px",
      }}
    >
      <div style={{ maxWidth: 1080, margin: "0 auto", display: "grid", gap: 24 }}>
        {/* Hero / Welcome & Mission */}
        <section
          style={{
            background: t.cardBg,
            border: `1px solid ${t.cardBorder}`,
            borderRadius: 22,
            padding: "clamp(24px, 4vw, 40px)",
            backdropFilter: "blur(12px)",
          }}
        >
          <div
            style={{
              display: "inline-block",
              padding: "6px 14px",
              borderRadius: 999,
              background: t.accentSoft,
              color: darkMode ? "#c7d2fe" : "#4338ca",
              fontSize: 13,
              fontWeight: 700,
              marginBottom: 14,
            }}
          >
            {profile.baseLocation}
          </div>

          <h1 style={{ margin: "0 0 12px", fontSize: "clamp(30px, 5vw, 44px)", fontWeight: 800 }}>
            About {profile.brandName}
          </h1>
          <p style={{ margin: "0 0 14px", fontSize: 17, lineHeight: 1.7, color: t.text }}>
            {profile.welcome}
          </p>
          <p style={{ margin: "0 0 24px", fontSize: 16, lineHeight: 1.7, color: t.textSub }}>
            {profile.mission}
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <Link
              to="/tours"
              style={{
                padding: "12px 22px",
                borderRadius: 12,
                textDecoration: "none",
                color: "#fff",
                fontWeight: 700,
                background: "linear-gradient(135deg, #667eea, #764ba2)",
              }}
            >
              Explore Tours
            </Link>
            <Link
              to="/contact"
              style={{
                padding: "12px 22px",
                borderRadius: 12,
                textDecoration: "none",
                color: t.text,
                fontWeight: 700,
                border: `1px solid ${t.cardBorder}`,
                background: "transparent",
              }}
            >
              Contact Us
            </Link>
            <a
              href={TRIPADVISOR_URL}
              target="_blank"
              rel="noreferrer"
              style={{
                padding: "12px 22px",
                borderRadius: 12,
                textDecoration: "none",
                color: darkMode ? "#c7d2fe" : "#4338ca",
                fontWeight: 700,
                border: `1px solid ${t.cardBorder}`,
                background: t.accentSoft,
              }}
            >
              View Tripadvisor Listing
            </a>
          </div>
        </section>

        {/* Why Travel With Us & Vision */}
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 20,
          }}
        >
          <div
            style={{
              background: t.cardBg,
              border: `1px solid ${t.cardBorder}`,
              borderRadius: 20,
              padding: 28,
            }}
          >
            <h2 style={{ margin: "0 0 14px", fontSize: 22 }}>🌟 Why Travel With Us?</h2>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 10, lineHeight: 1.6 }}>
              {profile.whyTravelWithUs.map((item) => (
                <li key={item} style={{ display: "flex", gap: 8, color: t.textSub }}>
                  <span style={{ color: "#10b981", fontWeight: 700 }}>✔</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            style={{
              background: t.cardBg,
              border: `1px solid ${t.cardBorder}`,
              borderRadius: 20,
              padding: 28,
            }}
          >
            <h2 style={{ margin: "0 0 14px", fontSize: 22 }}>📍 Our Vision</h2>
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.7, color: t.textSub }}>
              {profile.vision}
            </p>
          </div>
        </section>

        {/* Operator Information & Bio */}
        <section
          style={{
            background: t.cardBg,
            border: `1px solid ${t.cardBorder}`,
            borderRadius: 20,
            padding: 28,
            display: "grid",
            gap: 16,
          }}
        >
          <div>
            <h2 style={{ margin: "0 0 6px", fontSize: 24 }}>Operator Information</h2>
            <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: t.accent }}>
              {OPERATOR_INFO.businessName} • {OPERATOR_INFO.experience}
            </p>
          </div>

          <p style={{ margin: 0, fontSize: 15, lineHeight: 1.75, color: t.textSub }}>
            {OPERATOR_INFO.operatorBio}
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 14,
              paddingTop: 6,
            }}
          >
            <div style={{ padding: 16, borderRadius: 14, background: t.accentSoft }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: t.accent, marginBottom: 4 }}>
                Business Name
              </div>
              <div style={{ fontWeight: 700 }}>{OPERATOR_INFO.businessName}</div>
            </div>

            <div style={{ padding: 16, borderRadius: 14, background: t.accentSoft }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: t.accent, marginBottom: 4 }}>
                Email
              </div>
              <a
                href={`mailto:${OPERATOR_INFO.email}`}
                style={{ fontWeight: 700, color: t.text, textDecoration: "none" }}
              >
                {OPERATOR_INFO.email}
              </a>
            </div>

            <div style={{ padding: 16, borderRadius: 14, background: t.accentSoft }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: t.accent, marginBottom: 4 }}>
                Phone Number
              </div>
              <a
                href={OPERATOR_INFO.phoneHref}
                style={{ fontWeight: 700, color: t.text, textDecoration: "none" }}
              >
                {OPERATOR_INFO.phone}
              </a>
            </div>

            <div style={{ padding: 16, borderRadius: 14, background: t.accentSoft }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: t.accent, marginBottom: 4 }}>
                Transport Options
              </div>
              <div style={{ fontWeight: 700 }}>{OPERATOR_INFO.vehicles}</div>
            </div>
          </div>
        </section>

        {/* Team Grid */}
        <section>
          <h2 style={{ margin: "0 0 14px", fontSize: 22 }}>Meet the Team</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 18,
            }}
          >
            {profile.team.map((member) => (
              <div
                key={member.name}
                style={{
                  background: t.cardBg,
                  border: `1px solid ${t.cardBorder}`,
                  borderRadius: 18,
                  padding: 22,
                }}
              >
                <h3 style={{ margin: "0 0 4px", fontSize: 18 }}>{member.name}</h3>
                <div style={{ fontSize: 13, fontWeight: 700, color: t.accent, marginBottom: 10 }}>
                  {member.title}
                </div>
                <p style={{ margin: 0, fontSize: 14, color: t.textSub, lineHeight: 1.55 }}>
                  {member.focus}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Reviews */}
        <section
          style={{
            background: t.cardBg,
            border: `1px solid ${t.cardBorder}`,
            borderRadius: 20,
            padding: 28,
          }}
        >
          <h2 style={{ margin: "0 0 14px", fontSize: 22 }}>Traveler Reviews</h2>
          <div style={{ display: "grid", gap: 14 }}>
            {profile.featuredReviews.map((rev, idx) => (
              <blockquote
                key={idx}
                style={{
                  margin: 0,
                  padding: "16px 20px",
                  borderLeft: `4px solid ${t.accent}`,
                  borderRadius: 10,
                  background: t.accentSoft,
                }}
              >
                <p style={{ margin: "0 0 8px", fontStyle: "italic", lineHeight: 1.6 }}>
                  “{rev.quote}”
                </p>
                <footer style={{ fontSize: 13, fontWeight: 700, color: t.textSub }}>
                  — {rev.author} ({rev.trip})
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}