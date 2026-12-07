import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard({ darkMode }) {
  const navigate = useNavigate();

  const [tours, setTours] = useState(() => {
    const saved = localStorage.getItem("tours");
    return saved ? JSON.parse(saved) : [];
  });

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("adventure");
  const [price, setPrice] = useState("");
  const [days, setDays] = useState("");
  const [image, setImage] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);

  useEffect(() => {
    localStorage.setItem("tours", JSON.stringify(tours));
  }, [tours]);

  const handleLogout = () => {
    localStorage.removeItem("role");
    navigate("/login");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !category || !price || !days || !image) return;

    const newTour = { title, category, price, days, image };

    if (editingIndex !== null) {
      const updated = [...tours];
      updated[editingIndex] = newTour;
      setTours(updated);
      setEditingIndex(null);
    } else {
      setTours([...tours, newTour]);
    }

    setTitle("");
    setCategory("adventure");
    setPrice("");
    setDays("");
    setImage("");
  };

  const handleEdit = (index) => {
    const t = tours[index];
    setTitle(t.title);
    setCategory(t.category);
    setPrice(t.price);
    setDays(t.days);
    setImage(t.image);
    setEditingIndex(index);
  };

  const handleDelete = (index) => {
    if (window.confirm("Delete this tour?")) {
      setTours(tours.filter((_, i) => i !== index));
    }
  };

  // 🎨 THEME
  const t = {
    bg: darkMode
      ? "radial-gradient(circle at 20% 20%, #1a1a2e, #0a0a0a 60%)"
      : "linear-gradient(135deg, #e0e7ff, #f0f4ff)",

    text: darkMode ? "white" : "#1f2937",
    textSub: darkMode ? "rgba(255,255,255,0.6)" : "#6b7280",

    cardBg: darkMode ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.55)",
    cardBorder: darkMode ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.6)",

    inputBg: darkMode ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.7)",
    inputBorder: darkMode ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.7)",
    inputText: darkMode ? "white" : "#1f2937",
    inputPlaceholder: darkMode ? "rgba(255,255,255,0.4)" : "#9ca3af",

    tableBg: darkMode ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.6)",
    tableBorder: darkMode ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.07)",
    tableHeadBg: darkMode ? "rgba(255,255,255,0.08)" : "rgba(102,126,234,0.1)",
    tableHeadText: darkMode ? "white" : "#667eea",

    hoverBg: darkMode ? "rgba(255,255,255,0.06)" : "rgba(102,126,234,0.08)",

    blobOpacity: darkMode ? 0.35 : 0.25,
  };

  const glowShadow = darkMode
    ? "0 0 60px rgba(102,126,234,0.15)"
    : "0 20px 60px rgba(102,126,234,0.12)";

  return (
    <div style={{ minHeight: "100vh", background: t.bg, position: "relative", overflow: "hidden", color: t.text }}>

      {/* 🌈 Animated Blobs */}
      <div style={{ position: "fixed", inset: 0, zIndex: 0 }}>
        {["#667eea", "#f093fb", "#4facfe"].map((c, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: 500,
              height: 500,
              borderRadius: "50%",
              filter: "blur(120px)",
              background: c,
              opacity: t.blobOpacity,
              animation: `float ${20 + i * 5}s linear infinite`,
              top: `${i * 20}%`,
              left: `${i * 30}%`,
            }}
          />
        ))}
      </div>

      <div style={{ position: "relative", zIndex: 1, maxWidth: 1100, margin: "0 auto", padding: 30 }}>

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 30 }}>
          <h1 style={{ fontSize: 32 }}>👑 Admin Dashboard</h1>
          <button onClick={handleLogout} style={{
            background: "#f5576c", border: "none", padding: "10px 22px",
            borderRadius: 10, color: "#fff", cursor: "pointer"
          }}>Logout</button>
        </div>

        {/* Form Card */}
        <div style={{
          background: t.cardBg,
          border: `1px solid ${t.cardBorder}`,
          borderRadius: 18,
          padding: 28,
          backdropFilter: "blur(18px) saturate(140%)",
          WebkitBackdropFilter: "blur(18px) saturate(140%)",
          boxShadow: glowShadow,
          marginBottom: 40,
        }}>
          <h2>{editingIndex !== null ? "✏️ Edit Tour" : "➕ Add New Tour"}</h2>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            {[{v:title,s:setTitle,p:"Tour Title"},
              {v:price,s:setPrice,p:"Price ($)",type:"number"},
              {v:days,s:setDays,p:"Days",type:"number"},
              {v:image,s:setImage,p:"Image URL"}].map((f,i)=>(
              <input key={i} type={f.type||"text"} placeholder={f.p} value={f.v}
                onChange={e=>f.s(e.target.value)}
                style={{
                  flex:"1 1 180px", padding:12, borderRadius:10,
                  border:`1px solid ${t.inputBorder}`, background:t.inputBg,
                  color:t.inputText, outline:"none"
                }}/>
            ))}

            <select value={category} onChange={e=>setCategory(e.target.value)}
              style={{
                flex:"1 1 150px", padding:12, borderRadius:10,
                border:`1px solid ${t.inputBorder}`, background:t.inputBg,
                color:t.inputText
              }}>
              {["adventure","beach","culture","nature","city"].map(c=>(
                <option key={c} value={c}>{c}</option>
              ))}
            </select>

            <button type="submit" style={{
              padding:"12px 28px", borderRadius:12, border:"none",
              background:"linear-gradient(135deg,#667eea,#764ba2)",
              color:"#fff", fontWeight:600, cursor:"pointer"
            }}>
              {editingIndex !== null ? "Update" : "Add"}
            </button>
          </form>
        </div>

        {/* Table */}
        <div style={{
          borderRadius: 18,
          overflow: "hidden",
          border: `1px solid ${t.cardBorder}`,
          backdropFilter: "blur(18px) saturate(140%)",
          WebkitBackdropFilter: "blur(18px) saturate(140%)",
          boxShadow: glowShadow,
        }}>
          <table style={{ width: "100%", borderCollapse: "collapse", background: t.tableBg }}>
            <thead style={{ background: t.tableHeadBg }}>
              <tr>
                {["Photo","Title","Category","Days","Price","Actions"].map(h=>(
                  <th key={h} style={{ padding:14, color:t.tableHeadText, textAlign:"left" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tours.length===0 && (
                <tr><td colSpan="6" style={{ textAlign:"center", padding:40, color:t.textSub }}>No tours yet.</td></tr>
              )}
              {tours.map((tour,i)=>(
                <tr key={i} onMouseEnter={e=>e.currentTarget.style.background=t.hoverBg}
                    onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                  <td style={{padding:12}}><img src={tour.image} alt="" style={{width:80,height:60,objectFit:"cover",borderRadius:8}}/></td>
                  <td>{tour.title}</td>
                  <td>
                    <span style={{
                      padding:"4px 12px", borderRadius:20, fontSize:13,
                      background:"rgba(102,126,234,0.15)",
                      backdropFilter:"blur(6px)",
                      border:"1px solid rgba(102,126,234,0.25)"
                    }}>{tour.category}</span>
                  </td>
                  <td>{tour.days} Days</td>
                  <td>${tour.price}</td>
                  <td style={{display:"flex",gap:8}}>
                    <button onClick={()=>handleEdit(i)} style={{background:"#4facfe",border:"none",padding:"6px 14px",borderRadius:8,color:"#fff"}}>Edit</button>
                    <button onClick={()=>handleDelete(i)} style={{background:"#f5576c",border:"none",padding:"6px 14px",borderRadius:8,color:"#fff"}}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <style>{`
        @keyframes float {
          from { transform: rotate(0deg) translateY(0px); }
          to { transform: rotate(360deg) translateY(20px); }
        }
        input::placeholder { color: ${t.inputPlaceholder}; }
      `}</style>
    </div>
  );
}
