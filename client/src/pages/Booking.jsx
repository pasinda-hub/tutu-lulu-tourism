import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import DestinationMapPicker, {
  buildMapDestinations,
  getDestinationOptions,
} from "../components/booking/DestinationMapPicker";

const API_URL = import.meta.env.VITE_API_URL || "https://tutu-lulu-api.onrender.com";

const DEFAULT_PACKAGES = [
  { name: "Standard", pricePerDay: 80 },
  { name: "Deluxe", pricePerDay: 130 },
];

function findMatchingTourId(query, tours) {
  if (!query || !Array.isArray(tours) || tours.length === 0) return "";
  const needle = query.trim().toLowerCase();
  if (!needle) return "";

  const titleExact = tours.find(
    (tour) => String(tour.title || "").trim().toLowerCase() === needle
  );
  if (titleExact) return String(titleExact._id);

  const destMatch = tours.find((tour) =>
    (tour.destinations || []).some((d) => {
      const val = String(d).toLowerCase();
      return val === needle || val.includes(needle) || needle.includes(val);
    })
  );
  if (destMatch) return String(destMatch._id);

  const titleMatch = tours.find((tour) => {
    const title = String(tour.title || "").toLowerCase();
    return title.includes(needle) || needle.includes(title);
  });
  if (titleMatch) return String(titleMatch._id);

  return "";
}

export default function Booking({ darkMode = false }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const preselectedTourId = searchParams.get("tourId") || "";

  const [tours, setTours] = useState([]);
  const [selectedTourId, setSelectedTourId] = useState(preselectedTourId);
  const [tourNameInput, setTourNameInput] = useState("");
  const [loadingTours, setLoadingTours] = useState(true);

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [destination, setDestination] = useState("Kithulgala");
  const [customCoords, setCustomCoords] = useState(null);
  const [locating, setLocating] = useState(false);
  const [packageName, setPackageName] = useState("Standard");
  const [startDate, setStartDate] = useState("2027-01-01");
  const [durationDays, setDurationDays] = useState(1);
  const [people, setPeople] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState("qr");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    let active = true;

    async function loadTours() {
      try {
        setLoadingTours(true);
        const res = await fetch(`${API_URL}/api/tours`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed to load tours");
        if (!active) return;

        const list = Array.isArray(data) ? data : [];
        setTours(list);

        if (list.length > 0) {
          const matched = list.find((t) => String(t._id) === String(preselectedTourId));
          const initial = matched || list[0];
          setSelectedTourId(initial._id);
          setTourNameInput(initial.title || initial.destinations?.[0] || "Sri Lanka Tour");
          const firstDest = initial.destinations?.[0] || initial.title || "Kithulgala";
          setDestination(firstDest);
          const firstPkg = initial.packages?.[0]?.name || "Standard";
          setPackageName(firstPkg);
        }
      } catch (err) {
        if (active) setError(err.message || "Could not load tours.");
      } finally {
        if (active) setLoadingTours(false);
      }
    }

    loadTours();
    return () => {
      active = false;
    };
  }, [preselectedTourId]);

  const selectedTour = useMemo(
    () => tours.find((t) => String(t._id) === String(selectedTourId)) || null,
    [tours, selectedTourId]
  );

  const packages = useMemo(() => {
    if (Array.isArray(selectedTour?.packages) && selectedTour.packages.length > 0) {
      return selectedTour.packages;
    }
    const base = Number(selectedTour?.price) || 80;
    return [
      { name: "Standard", pricePerDay: base },
      { name: "Deluxe", pricePerDay: Math.round(base * 1.6) },
    ];
  }, [selectedTour]);

  const activePackage = useMemo(
    () => packages.find((p) => p.name === packageName) || packages[0] || DEFAULT_PACKAGES[0],
    [packages, packageName]
  );

  const destinationOptions = useMemo(() => {
    const base = getDestinationOptions(selectedTour);
    if (
      destination &&
      !base.some((name) => name.toLowerCase() === destination.toLowerCase())
    ) {
      return [destination, ...base];
    }
    return base;
  }, [selectedTour, destination]);

  const mapDestinations = useMemo(
    () => buildMapDestinations(selectedTour),
    [selectedTour]
  );

  useEffect(() => {
    if (!packages.some((p) => p.name === packageName)) {
      setPackageName(packages[0]?.name || "Standard");
    }
  }, [packages, packageName]);

  const maxDays = Number(selectedTour?.maxAllowedDays) || 30;
  const numericDays = Math.max(1, Math.min(maxDays, Number(durationDays) || 1));
  const numericPeople = Math.max(1, Number(people) || 1);
  const pricePerDay = Number(activePackage?.pricePerDay) || Number(selectedTour?.price) || 80;
  const estimatedTotal = pricePerDay * numericDays * numericPeople;

  const handleTourSelect = (nextId) => {
    setSelectedTourId(nextId);
    setCustomCoords(null);
    const nextTour = tours.find((t) => String(t._id) === String(nextId));
    if (nextTour) {
      setTourNameInput(nextTour.title || nextTour.destinations?.[0] || "Sri Lanka Tour");
      const nextDest = nextTour.destinations?.[0] || nextTour.title || "Kithulgala";
      setDestination(nextDest);
      setPackageName(nextTour.packages?.[0]?.name || "Standard");
    }
  };

  const handleTourNameChange = (nextName) => {
    setTourNameInput(nextName);
    const matchedTourId = findMatchingTourId(nextName, tours);
    if (matchedTourId && matchedTourId !== String(selectedTourId)) {
      setSelectedTourId(matchedTourId);
    }
  };

  const handleDestinationSelect = (nextDest) => {
    setDestination(nextDest);
    setCustomCoords(null);
    const matchedTourId = findMatchingTourId(nextDest, tours);
    if (matchedTourId && matchedTourId !== String(selectedTourId)) {
      setSelectedTourId(matchedTourId);
      const matchedTour = tours.find((t) => String(t._id) === matchedTourId);
      if (matchedTour?.title) setTourNameInput(matchedTour.title);
    }
  };

  const handleMapLocationSelect = useCallback(
    ({ name, lat, lng, isCustom, resolving }) => {
      setDestination(name);
      setLocating(Boolean(resolving));
      setCustomCoords(isCustom ? { lat, lng } : null);

      const matchedTourId = findMatchingTourId(name, tours);
      if (matchedTourId && matchedTourId !== String(selectedTourId)) {
        setSelectedTourId(matchedTourId);
        const matchedTour = tours.find((t) => String(t._id) === matchedTourId);
        if (matchedTour?.title) setTourNameInput(matchedTour.title);
      }
    },
    [tours, selectedTourId]
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setConfirmation(null);

    if (!customerName.trim() || !customerEmail.trim()) {
      setError("Please enter your name and email address.");
      return;
    }

    if (!selectedTourId) {
      setError("Please select a tour before booking.");
      return;
    }

    const cleanDestination = destination.trim() || "Sri Lanka";
    const cleanTourName = tourNameInput.trim() || selectedTour?.title || "Sri Lanka Tour";

    setSubmitting(true);
    try {
      const res = await fetch(`${API_URL}/api/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tourId: selectedTourId,
          customTourName: cleanTourName,
          customerName: customerName.trim(),
          customerEmail: customerEmail.trim(),
          destination: cleanDestination,
          packageName: activePackage.name,
          startDate,
          durationDays: numericDays,
          people: numericPeople,
          paymentMethod,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Booking failed");
      }

      setConfirmation(
        data.booking || {
          customTourName: cleanTourName,
          destination: cleanDestination,
          totalAmount: estimatedTotal,
          paymentStatus: "pending",
        }
      );
    } catch (err) {
      setError(err.message || "Could not submit booking.");
    } finally {
      setSubmitting(false);
    }
  };

  const t = {
    bg: darkMode
      ? "radial-gradient(circle at 20% 20%, #1a1a2e, #0a0a0a 65%)"
      : "linear-gradient(135deg, #e0e7ff, #f0f4ff)",
    text: darkMode ? "#f8fafc" : "#1f2937",
    textSub: darkMode ? "rgba(248,250,252,0.72)" : "#4b5563",
    cardBg: darkMode ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.88)",
    cardBorder: darkMode ? "rgba(255,255,255,0.12)" : "rgba(102,126,234,0.22)",
    inputBg: darkMode ? "rgba(255,255,255,0.06)" : "#ffffff",
    inputBorder: darkMode ? "rgba(255,255,255,0.18)" : "rgba(102,126,234,0.3)",
    accentSoft: darkMode ? "rgba(102,126,234,0.18)" : "rgba(102,126,234,0.1)",
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 14px",
    borderRadius: 12,
    border: `1px solid ${t.inputBorder}`,
    background: t.inputBg,
    color: t.text,
    fontSize: 15,
    outline: "none",
    boxSizing: "border-box",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: t.bg,
        color: t.text,
        padding: "104px 20px 72px",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{ maxWidth: 880, margin: "0 auto", display: "grid", gap: 22 }}
      >
        <div style={{ textAlign: "center" }}>
          <h1
            style={{
              margin: "0 0 8px",
              fontSize: "clamp(30px, 4.5vw, 42px)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
              fontFamily: "'Poppins', sans-serif",
              color: t.text,
            }}
          >
            Book Your{" "}
            <span
              style={{
                background: darkMode
                  ? "linear-gradient(135deg, #818cf8 0%, #c084fc 55%, #f472b6 100%)"
                  : "linear-gradient(135deg, #0e36ea 0%, #7039a6 55%, #760a83 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                display: "inline-block",
              }}
            >
              Sri Lanka Tour
            </span>
          </h1>
          <p style={{ margin: 0, color: t.textSub }}>
            Private trips coordinated with Mohan Suranga &amp; Tutu Lulu Tourism
          </p>
        </div>

        {error && (
          <div
            style={{
              padding: 14,
              borderRadius: 12,
              background: "rgba(245,87,108,0.18)",
              border: "1px solid #f5576c",
              fontWeight: 600,
            }}
          >
            {error}
          </div>
        )}

        {confirmation && (
          <div
            style={{
              padding: 18,
              borderRadius: 14,
              background: "rgba(16,185,129,0.16)",
              border: "1px solid #10b981",
            }}
          >
            <div style={{ fontWeight: 800, fontSize: 17, marginBottom: 4 }}>
              Booking Confirmed!
            </div>
            <div style={{ fontSize: 14, color: t.textSub }}>
              Tour: <strong>{confirmation.customTourName || tourNameInput}</strong> • Destination:{" "}
              <strong>{confirmation.destination || destination}</strong> • Package:{" "}
              <strong>{activePackage.name}</strong> • Total:{" "}
              <strong>${confirmation.totalAmount ?? estimatedTotal}</strong> • Status:{" "}
              <strong>{confirmation.paymentStatus || "pending"}</strong>
            </div>
          </div>
        )}

        {/* 1. Traveler Contact Details */}
        <section
          style={{
            background: t.cardBg,
            border: `1px solid ${t.cardBorder}`,
            borderRadius: 20,
            padding: 24,
            display: "grid",
            gap: 16,
          }}
        >
          <h2 style={{ margin: 0, fontSize: 20 }}>1. Traveler Contact Details</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 14,
            }}
          >
            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 6 }}>
                Full Name
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Kasun Perera"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                style={inputStyle}
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 6 }}>
                Email Address
              </label>
              <input
                type="email"
                required
                placeholder="kasun@example.com"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                style={inputStyle}
              />
            </div>
          </div>
        </section>

        {/* 2. Trip Configuration */}
        <section
          style={{
            background: t.cardBg,
            border: `1px solid ${t.cardBorder}`,
            borderRadius: 20,
            padding: 24,
            display: "grid",
            gap: 16,
          }}
        >
          <h2 style={{ margin: 0, fontSize: 20 }}>2. Trip Configuration</h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 14,
            }}
          >
            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 6 }}>
                Base Tour Package
              </label>
              <select
                value={selectedTourId}
                disabled={loadingTours || tours.length === 0}
                onChange={(e) => handleTourSelect(e.target.value)}
                style={inputStyle}
              >
                {loadingTours && <option value="">Loading tours...</option>}
                {!loadingTours && tours.length === 0 && (
                  <option value="">No tours available</option>
                )}
                {tours.map((tour) => (
                  <option key={tour._id} value={tour._id}>
                    {tour.title || tour.destinations?.[0] || "Sri Lanka Tour"}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 6 }}>
                Tour Name (Editable)
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Custom Kandy & Hill Country Tour"
                value={tourNameInput}
                onChange={(e) => handleTourNameChange(e.target.value)}
                style={inputStyle}
              />
            </div>
          </div>

          <div>
            <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 6 }}>
              Destination Name (Editable or Pick Below)
            </label>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                gap: 12,
              }}
            >
              <input
                type="text"
                required
                placeholder="e.g. Rajanganaya, Kandy, Ella"
                value={destination}
                onChange={(e) => handleDestinationSelect(e.target.value)}
                style={inputStyle}
              />

              <select
                value={destination}
                onChange={(e) => handleDestinationSelect(e.target.value)}
                style={inputStyle}
              >
                {destinationOptions.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </div>

            <DestinationMapPicker
              selectedDestination={destination}
              customCoords={customCoords}
              locating={locating}
              onSelectLocation={handleMapLocationSelect}
              destinations={mapDestinations}
              darkMode={darkMode}
            />
          </div>

          {/* Package Tier commented out as requested
          <div>
            <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 6 }}>
              Package Tier
            </label>
            <select
              value={activePackage.name}
              onChange={(e) => setPackageName(e.target.value)}
              style={inputStyle}
            >
              {packages.map((pkg) => (
                <option key={pkg.name} value={pkg.name}>
                  {pkg.name} (${pkg.pricePerDay} / day)
                </option>
              ))}
            </select>
          </div>
          */}

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
              gap: 14,
            }}
          >
            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 6 }}>
                Start Date
              </label>
              <input
                type="date"
                required
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                style={inputStyle}
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 6 }}>
                Duration (Days)
              </label>
              <input
                type="number"
                min={1}
                max={maxDays}
                required
                value={durationDays}
                onChange={(e) => setDurationDays(e.target.value)}
                style={inputStyle}
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 6 }}>
                People
              </label>
              <input
                type="number"
                min={1}
                required
                value={people}
                onChange={(e) => setPeople(e.target.value)}
                style={inputStyle}
              />
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", paddingTop: 4 }}>
            <button
              type="submit"
              disabled={submitting || loadingTours}
              style={{
                flex: "1 1 220px",
                padding: "14px 24px",
                borderRadius: 14,
                border: "none",
                background: "linear-gradient(135deg, #667eea, #764ba2)",
                color: "#fff",
                fontSize: 16,
                fontWeight: 700,
                cursor: submitting ? "not-allowed" : "pointer",
              }}
            >
              {submitting ? "Submitting Booking..." : "Confirm Booking"}
            </button>
            <button
              type="button"
              onClick={() => navigate("/tours")}
              style={{
                padding: "14px 20px",
                borderRadius: 14,
                border: `1px solid ${t.inputBorder}`,
                background: "transparent",
                color: t.text,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Back to Tours
            </button>
          </div>
        </section>

        {/* 3. Payment & Summary commented out as requested
        <section
          style={{
            background: t.cardBg,
            border: `1px solid ${t.cardBorder}`,
            borderRadius: 20,
            padding: 24,
            display: "grid",
            gap: 16,
          }}
        >
          <h2 style={{ margin: 0, fontSize: 20 }}>3. Payment &amp; Summary</h2>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {[
              { id: "qr", label: "QR Transfer" },
              { id: "card", label: "Card Reservation" },
            ].map((method) => (
              <button
                key={method.id}
                type="button"
                onClick={() => setPaymentMethod(method.id)}
                style={{
                  padding: "10px 18px",
                  borderRadius: 12,
                  border:
                    paymentMethod === method.id
                      ? "none"
                      : `1px solid ${t.inputBorder}`,
                  background:
                    paymentMethod === method.id
                      ? "linear-gradient(135deg, #667eea, #764ba2)"
                      : t.inputBg,
                  color: paymentMethod === method.id ? "#fff" : t.text,
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                {method.label}
              </button>
            ))}
          </div>

          <div
            style={{
              padding: 16,
              borderRadius: 14,
              background: t.accentSoft,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            <div style={{ fontSize: 14, color: t.textSub }}>
              ${pricePerDay}/day × {numericDays} day(s) × {numericPeople} person(s)
            </div>
            <div style={{ fontSize: 24, fontWeight: 800 }}>Total: ${estimatedTotal}</div>
          </div>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button
              type="submit"
              disabled={submitting || loadingTours}
              style={{
                flex: "1 1 220px",
                padding: "14px 24px",
                borderRadius: 14,
                border: "none",
                background: "linear-gradient(135deg, #667eea, #764ba2)",
                color: "#fff",
                fontSize: 16,
                fontWeight: 700,
                cursor: submitting ? "not-allowed" : "pointer",
              }}
            >
              {submitting ? "Submitting Booking..." : "Confirm Booking"}
            </button>
            <button
              type="button"
              onClick={() => navigate("/tours")}
              style={{
                padding: "14px 20px",
                borderRadius: 14,
                border: `1px solid ${t.inputBorder}`,
                background: "transparent",
                color: t.text,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Back to Tours
            </button>
          </div>
        </section>
        */}
      </form>
    </div>
  );
}