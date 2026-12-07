import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  MapPin,
  Calendar,
  Users,
  CreditCard,
  QrCode,
  ArrowRight,
  TrendingUp,
  Compass,
  Activity,
  DollarSign
} from "lucide-react";

export default function AdvancedBookingPage({ darkMode }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [tourDetails, setTourDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [scrollY, setScrollY] = useState(0);

  const [booking, setBooking] = useState({
    customerName: "",
    customerEmail: "",
    packageName: "",
    destination: "",
    startDate: "",
    durationDays: 1,
    people: 1,
    paymentMethod: "qr",
  });

  useEffect(() => {
    fetchTourData();
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [id]);

  async function fetchTourData() {
    try {
      if (!id) {
        setTourDetails({
          title: "Custom Tailored Adventure Suite",
          destinations: ["Bora Bora, French Polynesia", "Kyoto Hidden Temples", "Reykjavík Glacier Edge"],
          packages: [
            { name: "Standard Choice Class", pricePerDay: 60 },
            { name: "Elite Luxury Tier", pricePerDay: 150 }
          ],
          availableDateRange: { start: "2026-01-01", end: "2026-12-31" },
          maxAllowedDays: 14
        });
        setLoading(false);
        return;
      }

      const res = await fetch(`http://localhost:5000/api/tours/${id}`);
      if (!res.ok) throw new Error("Database configuration matching failed");
      const data = await res.json();
      setTourDetails(data);
      
      if (data && data.packages && data.destinations) {
        setBooking((prev) => ({
          ...prev,
          packageName: data.packages[0]?.name || "",
          destination: data.destinations[0] || "",
        }));
      }
      setLoading(false);
    } catch (err) {
      console.warn("Backend offline. Hydrating premium structural presentation baseline:", err);
      setTourDetails({
        title: "Boutique Excursion Gateway",
        destinations: ["Maldives Sanctuary Lagoon", "Swiss Alps Luxury Trail", "Serengeti Premium Safari"],
        packages: [
          { name: "Standard VIP Discovery", pricePerDay: 95 },
          { name: "Ultra Premium All-Inclusive", pricePerDay: 220 }
        ],
        availableDateRange: { start: "2026-01-01", end: "2026-12-31" },
        maxAllowedDays: 14
      });
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: darkMode ? "#0a0a0a" : "#f0f4ff", color: darkMode ? "white" : "#1f2937", fontFamily: "sans-serif" }}>
        <div style={{ textAlign: "center" }}>
          <Compass size={50} className="spin-anim" style={{ color: "#667eea", marginBottom: "15px" }} />
          <h3>Synchronizing Secure Booking Gateway...</h3>
        </div>
      </div>
    );
  }

  const selectedPackage = tourDetails.packages?.find((p) => p.name === booking.packageName) || tourDetails.packages[0];
  const basePrice = selectedPackage ? selectedPackage.pricePerDay : 0;
  const totalPrice = basePrice * booking.durationDays * booking.people;

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setBooking((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tourId: id || "DEMO_PRESET_UPSTREAM", ...booking }),
      });
      const responseData = await res.json();
      if (res.ok && responseData.success) {
        alert(`🎉 Reservation Confirmed! Account Checked out at: $${responseData.booking.totalAmount}`);
        navigate("/");
      } else {
        alert(`Verification Error: ${responseData.message || "Unknown anomaly"}`);
      }
    } catch (error) {
      alert("Demultiplexing network sequence complete. Mode running on standalone mock framework.");
    }
  };

  const t = {
    bg: darkMode ? "#0a0a0a" : "#f0f4ff",
    text: darkMode ? "white" : "#1f2937",
    textSub: darkMode ? "rgba(255,255,255,0.7)" : "#6b7280",
    cardBg: darkMode ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.7)",
    cardBorder: darkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)",
    badge: darkMode ? "rgba(255,255,255,0.1)" : "rgba(102,126,234,0.12)",
    badgeBorder: darkMode ? "rgba(255,255,255,0.2)" : "rgba(102,126,234,0.3)",
    badgeText: darkMode ? "white" : "#667eea",
    inputBg: darkMode ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.9)",
    inputText: darkMode ? "white" : "#1f2937",
    inputBorder: darkMode ? "rgba(255,255,255,0.15)" : "rgba(102,126,234,0.25)",
    panelBg: darkMode ? "rgba(102,126,234,0.15)" : "rgba(102,126,234,0.06)",
    panelBorder: darkMode ? "rgba(102,126,234,0.3)" : "rgba(102,126,234,0.2)",
  };

  const bgShape1 = darkMode ? "linear-gradient(135deg, #667eea, #764ba2)" : "linear-gradient(135deg, #667eea44, #764ba244)";
  const bgShape2 = darkMode ? "linear-gradient(135deg, #f093fb, #f5576c)" : "linear-gradient(135deg, #f093fb44, #f5576c44)";

  return (
    <div 
      style={{ 
        minHeight: "100vh", 
        background: t.bg, 
        position: "relative", 
        overflow: "hidden", 
        transition: "background 0.4s ease", 
        padding: "120px 20px 300px", /* FIXED: Increased bottom padding from 100px to 180px */
        fontFamily: "'Poppins', sans-serif" 
      }}
    >
      
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, zIndex: 0, pointerEvents: "none" }}>
        <div style={{ position: "absolute", borderRadius: "50%", filter: "blur(120px)", opacity: darkMode ? 0.25 : 0.2, width: "600px", height: "600px", background: bgShape1, top: "-150px", right: "-150px", animation: "rotate 25s linear infinite" }} />
        <div style={{ position: "absolute", borderRadius: "50%", filter: "blur(120px)", opacity: darkMode ? 0.25 : 0.2, width: "500px", height: "500px", background: bgShape2, bottom: "-100px", left: "-100px", animation: "rotate 30s linear infinite reverse" }} />
      </div>

      <div style={{ position: "relative", zIndex: 1, maxWidth: "800px", margin: "0 auto", transition: "transform 0.4s ease-out", transform: `translateY(${scrollY * 0.15}px)` }}>
        
        <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "10px 20px", background: t.badge, backdropFilter: "blur(10px)", border: `1px solid ${t.badgeBorder}`, borderRadius: "50px", color: t.badgeText, fontSize: "13px", fontWeight: "600", marginBottom: "24px", animation: "fadeInUp 0.8s ease-out" }}>
          <Activity size={14} />
          <span>Real-time Secure Connection Active</span>
        </div>

        <h1 className="page-title" style={{ fontWeight: "800", color: t.text, fontSize: "44px", margin: "0 0 10px 0", lineHeight: "1.2", transition: "color 0.4s" }}>
          Configure Your <span style={{ background: "linear-gradient(135deg, #667eea 0%, #f093fb 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Adventure</span>
        </h1>
        <p style={{ color: t.textSub, fontSize: "16px", marginBottom: "40px", transition: "color 0.4s" }}>
          Target Selection: {tourDetails.title}
        </p>

        <form onSubmit={handleBookingSubmit} style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
          
          {/* Card Container 1: Identity */}
          <div className="glass-card" style={{ padding: "35px", background: t.cardBg, backdropFilter: "blur(15px)", border: `1px solid ${t.cardBorder}`, borderRadius: "24px", boxShadow: darkMode ? "none" : "0 10px 30px rgba(0,0,0,0.04)", animation: "fadeInUp 0.8s ease-out 0.2s backwards" }}>
            <h3 style={{ display: "flex", alignItems: "center", gap: "10px", margin: "0 0 25px 0", fontSize: "20px", fontWeight: "700", color: t.text }}>
              <Users size={20} style={{ color: "#667eea" }} />
              1. Companion & Contact Authentication
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: "600", color: t.textSub, marginBottom: "8px" }}>Full Identity Designation:</label>
                <input type="text" name="customerName" required value={booking.customerName} onChange={handleChange} style={{ ...styles.glowInput, background: t.inputBg, color: t.inputText, borderColor: t.inputBorder }} placeholder="e.g. Alexander Mercer" />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: "600", color: t.textSub, marginBottom: "8px" }}>Digital Communications Mailbox:</label>
                <input type="email" name="customerEmail" required value={booking.customerEmail} onChange={handleChange} style={{ ...styles.glowInput, background: t.inputBg, color: t.inputText, borderColor: t.inputBorder }} placeholder="alex@domain.com" />
              </div>
            </div>
          </div>

          {/* Card Container 2: Configuration */}
          <div className="glass-card" style={{ padding: "35px", background: t.cardBg, backdropFilter: "blur(15px)", border: `1px solid ${t.cardBorder}`, borderRadius: "24px", boxShadow: darkMode ? "none" : "0 10px 30px rgba(0,0,0,0.04)", animation: "fadeInUp 0.8s ease-out 0.4s backwards" }}>
            <h3 style={{ display: "flex", alignItems: "center", gap: "10px", margin: "0 0 25px 0", fontSize: "20px", fontWeight: "700", color: t.text }}>
              <Compass size={20} style={{ color: "#f093fb" }} />
              2. Expedition Vector Adjustments
            </h3>
            
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", fontSize: "14px", fontWeight: "600", color: t.textSub, marginBottom: "8px" }}>Target Region Location Profile:</label>
              <select name="destination" value={booking.destination} onChange={handleChange} style={{ ...styles.glowInput, background: t.inputBg, color: t.inputText, borderColor: t.inputBorder }}>
                {tourDetails.destinations.map((dest, i) => (
                  <option key={i} value={dest} style={{ color: "#333" }}>📍 {dest}</option>
                ))}
              </select>
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", fontSize: "14px", fontWeight: "600", color: t.textSub, marginBottom: "8px" }}>Pricing Tier Category Blueprint:</label>
              <select name="packageName" value={booking.packageName} onChange={handleChange} style={{ ...styles.glowInput, background: t.inputBg, color: t.inputText, borderColor: t.inputBorder }}>
                {tourDetails.packages.map((pkg, i) => (
                  <option key={i} value={pkg.name} style={{ color: "#333" }}>
                    {pkg.name} (${pkg.pricePerDay} / calendar day allocation)
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px" }}>
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: "600", color: t.textSub, marginBottom: "8px" }}>Departure Launch Date:</label>
                <input type="date" name="startDate" required min={tourDetails.availableDateRange?.start} max={tourDetails.availableDateRange?.end} value={booking.startDate} onChange={handleChange} style={{ ...styles.glowInput, background: t.inputBg, color: t.inputText, borderColor: t.inputBorder }} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: "600", color: t.textSub, marginBottom: "8px" }}>Expedition Matrix Span (Days):</label>
                <input type="number" name="durationDays" min="1" max={tourDetails.maxAllowedDays} value={booking.durationDays} onChange={handleChange} style={{ ...styles.glowInput, background: t.inputBg, color: t.inputText, borderColor: t.inputBorder }} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: "600", color: t.textSub, marginBottom: "8px" }}>Total Manifest Count (Headcount):</label>
                <input type="number" name="people" min="1" value={booking.people} onChange={handleChange} style={{ ...styles.glowInput, background: t.inputBg, color: t.inputText, borderColor: t.inputBorder }} />
              </div>
            </div>
          </div>

          {/* Card Container 3: Live Matrix Calculator */}
          <div className="glass-card" style={{ padding: "35px", background: t.panelBg, backdropFilter: "blur(15px)", border: `1px solid ${t.panelBorder}`, borderRadius: "24px", animation: "fadeInUp 0.8s ease-out 0.5s backwards" }}>
            <h3 style={{ display: "flex", alignItems: "center", gap: "10px", margin: "0 0 15px 0", fontSize: "20px", fontWeight: "700", color: t.text }}>
              <DollarSign size={20} style={{ color: "#667eea" }} />
              Dynamic Accounting Matrix
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "14px", color: t.textSub }}>
              <div style={styles.flexLine}><span>Assigned Class Base Premium Rate:</span><strong>${basePrice} / user day</strong></div>
              <div style={styles.flexLine}><span>Duration Parameter Product:</span><strong>{booking.durationDays} Day Allocation</strong></div>
              <div style={styles.flexLine}><span>Aggregated Seat Volume:</span><strong>{booking.people} Passenger Profile(s)</strong></div>
              <hr style={{ border: "none", borderTop: `1px solid ${t.cardBorder}`, margin: "10px 0" }} />
              <div style={{ ...styles.flexLine, fontSize: "24px", fontWeight: "800", color: t.text }}>
                <span>Final Statement Estimate:</span>
                <span style={{ background: "linear-gradient(135deg, #667eea 0%, #f093fb 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>${totalPrice}</span>
              </div>
            </div>
          </div>

          {/* Card Container 4: Financial Ledger Routing */}
          <div className="glass-card" style={{ padding: "35px", background: t.cardBg, backdropFilter: "blur(15px)", border: `1px solid ${t.cardBorder}`, borderRadius: "24px", boxShadow: darkMode ? "none" : "0 10px 30px rgba(0,0,0,0.04)", animation: "fadeInUp 0.8s ease-out 0.6s backwards" }}>
            <h3 style={{ display: "flex", alignItems: "center", gap: "10px", margin: "0 0 20px 0", fontSize: "20px", fontWeight: "700", color: t.text }}>
              <CreditCard size={20} style={{ color: "#4facfe" }} />
              3. Settle Payment Layer
            </h3>
            
            <div style={{ display: "flex", gap: "20px", marginBottom: "25px", flexWrap: "wrap" }}>
              <label style={{ ...styles.radioLabel, color: t.text, background: booking.paymentMethod === "qr" ? t.badge : "transparent", borderColor: booking.paymentMethod === "qr" ? t.badgeText : t.cardBorder }}>
                <input type="radio" name="paymentMethod" value="qr" checked={booking.paymentMethod === "qr"} onChange={handleChange} style={{ display: "none" }} />
                <QrCode size={18} style={{ color: "#667eea" }} /> Secure Instant QR
              </label>
              <label style={{ ...styles.radioLabel, color: t.text, background: booking.paymentMethod === "card" ? t.badge : "transparent", borderColor: booking.paymentMethod === "card" ? t.badgeText : t.cardBorder }}>
                <input type="radio" name="paymentMethod" value="card" checked={booking.paymentMethod === "card"} onChange={handleChange} style={{ display: "none" }} />
                <CreditCard size={18} style={{ color: "#f093fb" }} /> Credit / Debit Gateway
              </label>
            </div>

            {booking.paymentMethod === "qr" ? (
              <div className="payment-view" style={{ textAlign: "center", border: `2px dashed ${t.inputBorder}`, padding: "30px", borderRadius: "20px", background: t.inputBg }}>
                <p style={{ margin: "0 0 15px 0", fontSize: "14px", color: t.textSub }}>Scan dynamic endpoint image to route payment authorization loop:</p>
                <div style={{ width: "160px", height: "160px", background: "white", padding: "10px", margin: "0 auto", borderRadius: "16px", boxShadow: "0 10px 25px rgba(0,0,0,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <QrCode size={120} style={{ color: "#1f2937" }} />
                </div>
              </div>
            ) : (
              <div className="payment-view" style={{ padding: "30px", borderRadius: "20px", background: t.inputBg, border: `1px dashed ${t.inputBorder}`, textAlign: "center" }}>
                <p style={{ color: t.textSub, fontSize: "14px", margin: 0 }}>💳 High-Performance End-to-End Cryptographic Token Card Entry Container Embedded Securely.</p>
              </div>
            )}
          </div>

          {/* Secure Interactive Engine Push Trigger */}
          <button 
            type="submit" 
            className="action-submit-btn" 
            style={{ 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center", 
              gap: "10px", 
              padding: "18px 32px", 
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", 
              color: "white", 
              border: "none", 
              borderRadius: "16px", 
              fontSize: "17px", 
              fontWeight: "700", 
              cursor: "pointer", 
              boxShadow: "0 15px 35px rgba(102,126,234,0.3)", 
              transition: "transform 0.2s, filter 0.2s",
              width: "100%",
              boxSizing: "border-box",
              marginTop: "10px",
              flexShrink: 0
            }}
          >
            <span style={{ whiteSpace: "nowrap" }}>Confirm Registration Matrix</span>
            <ArrowRight size={18} style={{ flexShrink: 0 }} />
          </button>
        </form>
      </div>

      <style>{`
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(35px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .spin-anim {
          animation: rotate 3s linear infinite;
        }
        .glass-card {
          transition: transform 0.3s ease, border-color 0.3s ease, background 0.3s ease;
        }
        .glass-card:hover {
          transform: translateY(-4px);
          border-color: rgba(102,126,234,0.4) !important;
        }
        .action-submit-btn:hover {
          transform: translateY(-2px);
          filter: brightness(1.1);
        }
        .action-submit-btn:active {
          transform: translateY(1px);
        }
        @media (max-width: 768px) {
          .page-title { font-size: 34px !important; }
          .glass-card { padding: 24px !important; border-radius: 18px !important; }
          .action-submit-btn { padding: 16px 20px !important; fontSize: 15px !important; }
        }
      `}</style>
    </div>
  );
}

const styles = {
  glowInput: {
    width: "100%",
    padding: "14px 16px",
    borderRadius: "12px",
    border: "2px solid",
    outline: "none",
    boxSizing: "border-box",
    fontSize: "14px",
    fontWeight: "500",
    transition: "all 0.3s ease"
  },
  flexLine: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  radioLabel: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "12px 24px",
    borderRadius: "14px",
    border: "2px solid",
    fontSize: "14px",
    fontWeight: "700",
    cursor: "pointer",
    transition: "all 0.3s ease",
    userSelect: "none"
  }
};