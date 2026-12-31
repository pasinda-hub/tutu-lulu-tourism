import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const API_URL = import.meta.env.VITE_API_URL || "https://tutu-lulu-api.onrender.com";

export default function AdminDashboard({ darkMode }) {
  const navigate = useNavigate();
  const { token, logout } = useAuth();

  const [activeTab, setActiveTab] = useState("tours"); // "tours" | "bookings" | "contacts"

  const [tours, setTours] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [contacts, setContacts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("adventure");
  const [price, setPrice] = useState("");
  const [days, setDays] = useState("");
  const [image, setImage] = useState("");
  const [destinationsText, setDestinationsText] = useState("Sigiriya, Kandy, Ella");
  const [editingId, setEditingId] = useState(null);

  const authHeaders = { Authorization: `Bearer ${token}` };

  const fetchTours = useCallback(async () => {
    const res = await fetch(`${API_URL}/api/tours`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to load tours");
    setTours(Array.isArray(data) ? data : []);
  }, []);

  const fetchBookings = useCallback(async () => {
    const res = await fetch(`${API_URL}/api/bookings`, { headers: authHeaders });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to load bookings");
    setBookings(Array.isArray(data) ? data : []);
  }, [token]);

  const fetchContacts = useCallback(async () => {
    const res = await fetch(`${API_URL}/api/contact`, { headers: authHeaders });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to load contact messages");
    setContacts(Array.isArray(data) ? data : []);
  }, [token]);

  const loadAllAdminData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      await Promise.all([fetchTours(), fetchBookings(), fetchContacts()]);
    } catch (err) {
      setError(err.message || "Error loading admin data");
    } finally {
      setLoading(false);
    }
  }, [fetchTours, fetchBookings, fetchContacts]);

  useEffect(() => {
    loadAllAdminData();
  }, [loadAllAdminData]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const resetForm = () => {
    setTitle("");
    setCategory("adventure");
    setPrice("");
    setDays("");
    setImage("");
    setDestinationsText("Sigiriya, Kandy, Ella");
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !category || !price || !days || !image) return;

    const numericPrice = Number(price);
    const numericDays = Number(days);
    const destinations = destinationsText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      title: title.trim(),
      category,
      price: numericPrice,
      days: numericDays,
      image: image.trim(),
      destinations: destinations.length ? destinations : [title.trim()],
      packages: [
        { name: "Standard", pricePerDay: numericPrice },
        { name: "Deluxe", pricePerDay: Math.round(numericPrice * 1.6) },
      ],
      availableDateRange: { start: "2027-01-01", end: "2027-12-31" },
      maxAllowedDays: Math.max(14, numericDays),
    };

    try {
      setError("");
      const url = editingId ? `${API_URL}/api/tours/${editingId}` : `${API_URL}/api/tours`;
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          ...authHeaders,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to save tour");

      await fetchTours();
      resetForm();
    } catch (err) {
      setError(err.message || "Error saving tour");
    }
  };

  const handleEdit = (tour) => {
    setTitle(tour.title || "");
    setCategory(tour.category || "adventure");
    setPrice(tour.price ?? tour.packages?.[0]?.pricePerDay ?? "");
    setDays(tour.days ?? tour.maxAllowedDays ?? "");
    setImage(tour.image || "");
    setDestinationsText((tour.destinations || []).join(", "));
    setEditingId(tour._id);
    setActiveTab("tours");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this tour?")) return;

    try {
      setError("");
      const res = await fetch(`${API_URL}/api/tours/${id}`, {
        method: "DELETE",
        headers: authHeaders,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to delete tour");
      setTours((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.message || "Error deleting tour");
    }
  };

  const handleMarkRead = async (id) => {
    try {
      setError("");
      const res = await fetch(`${API_URL}/api/contact/${id}/read`, {
        method: "PATCH",
        headers: authHeaders,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to update message");
      setContacts((prev) => prev.map((m) => (m._id === id ? data : m)));
    } catch (err) {
      setError(err.message || "Error updating message");
    }
  };

  const t = {
    bg: darkMode
      ? "radial-gradient(circle at 20% 20%, #1a1a2e, #0a0a0a 60%)"
      : "linear-gradient(135deg, #e0e7ff, #f0f4ff)",
    text: darkMode ? "white" : "#1f2937",
    textSub: darkMode ? "rgba(255,255,255,0.65)" : "#6b7280",
    cardBg: darkMode ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.65)",
    cardBorder: darkMode ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.7)",
    inputBg: darkMode ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.8)",
    inputBorder: darkMode ? "rgba(255,255,255,0.15)" : "rgba(102,126,234,0.25)",
    inputText: darkMode ? "white" : "#1f2937",
    tableBg: darkMode ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.75)",
    tableHeadBg: darkMode ? "rgba(255,255,255,0.08)" : "rgba(102,126,234,0.12)",
    tableHeadText: darkMode ? "#c7d2fe" : "#4f46e5",
    hoverBg: darkMode ? "rgba(255,255,255,0.06)" : "rgba(102,126,234,0.08)",
  };

  const tabStyle = (key) => ({
    padding: "10px 18px",
    borderRadius: 12,
    border: activeTab === key ? "none" : `1px solid ${t.inputBorder}`,
    background: activeTab === key ? "linear-gradient(135deg,#667eea,#764ba2)" : t.cardBg,
    color: activeTab === key ? "#fff" : t.text,
    fontWeight: 600,
    cursor: "pointer",
  });

  return (
    <div style={{ minHeight: "100vh", background: t.bg, color: t.text, padding: "100px 24px 60px" }}>
      <div style={{ maxWidth: 1160, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 24 }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 32 }}>👑 Admin Dashboard</h1>
            <p style={{ margin: "4px 0 0", color: t.textSub, fontSize: 14 }}>
              Tours: {tours.length} • Bookings: {bookings.length} • Messages: {contacts.length}
            </p>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button
              onClick={loadAllAdminData}
              style={{ background: "#4facfe", border: "none", padding: "10px 16px", borderRadius: 10, color: "#fff", fontWeight: 600, cursor: "pointer" }}
            >
              Refresh
            </button>
            <button
              onClick={handleLogout}
              style={{ background: "#f5576c", border: "none", padding: "10px 20px", borderRadius: 10, color: "#fff", fontWeight: 600, cursor: "pointer" }}
            >
              Logout
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 24 }}>
          <button style={tabStyle("tours")} onClick={() => setActiveTab("tours")}>
            🗺️ Tours ({tours.length})
          </button>
          <button style={tabStyle("bookings")} onClick={() => setActiveTab("bookings")}>
            📅 Bookings ({bookings.length})
          </button>
          <button style={tabStyle("contacts")} onClick={() => setActiveTab("contacts")}>
            📩 Contact Us ({contacts.length})
          </button>
        </div>

        {error && (
          <div style={{ background: "rgba(245,87,108,0.18)", border: "1px solid #f5576c", padding: 12, borderRadius: 10, marginBottom: 20 }}>
            {error}
          </div>
        )}

        {/* TAB 1: TOURS */}
        {activeTab === "tours" && (
          <>
            <div style={{ background: t.cardBg, border: `1px solid ${t.cardBorder}`, borderRadius: 18, padding: 24, marginBottom: 28 }}>
              <h2 style={{ marginTop: 0 }}>{editingId ? "✏️ Edit Tour" : "➕ Add New Tour"}</h2>
              <form onSubmit={handleSubmit} style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                {[
                  { v: title, s: setTitle, p: "Tour Title" },
                  { v: price, s: setPrice, p: "Price ($)", type: "number" },
                  { v: days, s: setDays, p: "Days", type: "number" },
                  { v: image, s: setImage, p: "Image URL" },
                  { v: destinationsText, s: setDestinationsText, p: "Destinations (comma separated)" },
                ].map((f, i) => (
                  <input
                    key={i}
                    type={f.type || "text"}
                    placeholder={f.p}
                    value={f.v}
                    onChange={(e) => f.s(e.target.value)}
                    style={{ flex: "1 1 180px", padding: 12, borderRadius: 10, border: `1px solid ${t.inputBorder}`, background: t.inputBg, color: t.inputText }}
                  />
                ))}

                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  style={{ flex: "1 1 150px", padding: 12, borderRadius: 10, border: `1px solid ${t.inputBorder}`, background: t.inputBg, color: t.inputText }}
                >
                  {["adventure", "beach", "culture", "nature", "city", "mountain", "tropical"].map((c) => (
                    <option key={c} value={c} style={{ color: "#111" }}>{c}</option>
                  ))}
                </select>

                <button type="submit" style={{ padding: "12px 24px", borderRadius: 12, border: "none", background: "linear-gradient(135deg,#667eea,#764ba2)", color: "#fff", fontWeight: 600, cursor: "pointer" }}>
                  {editingId ? "Update" : "Add"}
                </button>
                {editingId && (
                  <button type="button" onClick={resetForm} style={{ padding: "12px 18px", borderRadius: 12, border: `1px solid ${t.inputBorder}`, background: "transparent", color: t.text, cursor: "pointer" }}>
                    Cancel
                  </button>
                )}
              </form>
            </div>

            <div style={{ borderRadius: 18, overflowX: "auto", border: `1px solid ${t.cardBorder}` }}>
              <table style={{ width: "100%", borderCollapse: "collapse", background: t.tableBg }}>
                <thead style={{ background: t.tableHeadBg }}>
                  <tr>
                    {["Photo", "Title", "Category", "Days", "Price", "Actions"].map((h) => (
                      <th key={h} style={{ padding: 14, color: t.tableHeadText, textAlign: "left" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {loading && (
                    <tr><td colSpan="6" style={{ textAlign: "center", padding: 32, color: t.textSub }}>Loading tours...</td></tr>
                  )}
                  {!loading && tours.length === 0 && (
                    <tr><td colSpan="6" style={{ textAlign: "center", padding: 32, color: t.textSub }}>No tours yet.</td></tr>
                  )}
                  {tours.map((tour) => (
                    <tr key={tour._id} onMouseEnter={(e) => (e.currentTarget.style.background = t.hoverBg)} onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
                      <td style={{ padding: 12 }}>
                        <img src={tour.image || "https://images.unsplash.com/photo-1587502536263-3d5b0b1b89b4"} alt={tour.title || "Tour"} style={{ width: 76, height: 54, objectFit: "cover", borderRadius: 8 }} />
                      </td>
                      <td style={{ padding: 12 }}>{tour.title || tour.destinations?.[0] || "Untitled Tour"}</td>
                      <td style={{ padding: 12 }}>{tour.category || "culture"}</td>
                      <td style={{ padding: 12 }}>{tour.days || tour.maxAllowedDays || 5} Days</td>
                      <td style={{ padding: 12 }}>${tour.price ?? tour.packages?.[0]?.pricePerDay ?? 0}</td>
                      <td style={{ padding: 12 }}>
                        <div style={{ display: "flex", gap: 8 }}>
                          <button onClick={() => handleEdit(tour)} style={{ background: "#4facfe", border: "none", padding: "6px 12px", borderRadius: 8, color: "#fff", cursor: "pointer" }}>Edit</button>
                          <button onClick={() => handleDelete(tour._id)} style={{ background: "#f5576c", border: "none", padding: "6px 12px", borderRadius: 8, color: "#fff", cursor: "pointer" }}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* TAB 2: BOOKINGS */}
        {activeTab === "bookings" && (
          <div style={{ borderRadius: 18, overflowX: "auto", border: `1px solid ${t.cardBorder}` }}>
            <table style={{ width: "100%", borderCollapse: "collapse", background: t.tableBg }}>
              <thead style={{ background: t.tableHeadBg }}>
                <tr>
                  {["Customer", "Email", "Tour Name", "Destination", "Package", "Start Date", "Days / People", "Total", "Payment"].map((h) => (
                    <th key={h} style={{ padding: 14, color: t.tableHeadText, textAlign: "left" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading && (
                  <tr><td colSpan="9" style={{ textAlign: "center", padding: 32, color: t.textSub }}>Loading bookings...</td></tr>
                )}
                {!loading && bookings.length === 0 && (
                  <tr><td colSpan="9" style={{ textAlign: "center", padding: 32, color: t.textSub }}>No bookings yet.</td></tr>
                )}
                {bookings.map((b) => (
                  <tr key={b._id} onMouseEnter={(e) => (e.currentTarget.style.background = t.hoverBg)} onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
                    <td style={{ padding: 12, fontWeight: 600 }}>{b.customerName}</td>
                    <td style={{ padding: 12 }}>{b.customerEmail}</td>
                    <td style={{ padding: 12 }}>{b.customTourName || "-"}</td>
                    <td style={{ padding: 12 }}>{b.destination}</td>
                    <td style={{ padding: 12 }}>{b.packageName}</td>
                    <td style={{ padding: 12 }}>{b.startDate ? new Date(b.startDate).toLocaleDateString() : "-"}</td>
                    <td style={{ padding: 12 }}>{b.durationDays}d / {b.people}p</td>
                    <td style={{ padding: 12, fontWeight: 700, color: "#16a34a" }}>${b.totalAmount}</td>
                    <td style={{ padding: 12 }}>{b.paymentMethod} ({b.paymentStatus || "pending"})</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 3: CONTACT US */}
        {activeTab === "contacts" && (
          <div style={{ borderRadius: 18, overflowX: "auto", border: `1px solid ${t.cardBorder}` }}>
            <table style={{ width: "100%", borderCollapse: "collapse", background: t.tableBg }}>
              <thead style={{ background: t.tableHeadBg }}>
                <tr>
                  {["Name", "Email", "Message", "Status", "Received", "Action"].map((h) => (
                    <th key={h} style={{ padding: 14, color: t.tableHeadText, textAlign: "left" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading && (
                  <tr><td colSpan="6" style={{ textAlign: "center", padding: 32, color: t.textSub }}>Loading messages...</td></tr>
                )}
                {!loading && contacts.length === 0 && (
                  <tr><td colSpan="6" style={{ textAlign: "center", padding: 32, color: t.textSub }}>No contact messages yet.</td></tr>
                )}
                {contacts.map((m) => (
                  <tr key={m._id} onMouseEnter={(e) => (e.currentTarget.style.background = t.hoverBg)} onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
                    <td style={{ padding: 12, fontWeight: 600 }}>{m.name}</td>
                    <td style={{ padding: 12 }}>{m.email}</td>
                    <td style={{ padding: 12, maxWidth: 360, whiteSpace: "pre-wrap" }}>{m.message}</td>
                    <td style={{ padding: 12 }}>
                      <span style={{ padding: "4px 10px", borderRadius: 999, fontSize: 12, fontWeight: 600, background: m.status === "read" ? "rgba(34,197,94,0.16)" : "rgba(234,179,8,0.2)" }}>
                        {m.status || "new"}
                      </span>
                    </td>
                    <td style={{ padding: 12 }}>{m.createdAt ? new Date(m.createdAt).toLocaleString() : "-"}</td>
                    <td style={{ padding: 12 }}>
                      {m.status !== "read" ? (
                        <button onClick={() => handleMarkRead(m._id)} style={{ background: "#10b981", border: "none", padding: "6px 12px", borderRadius: 8, color: "#fff", cursor: "pointer" }}>
                          Mark Read
                        </button>
                      ) : (
                        <span style={{ color: t.textSub, fontSize: 13 }}>Read</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}