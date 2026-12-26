import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export const SRI_LANKA_DESTINATIONS = [
  { name: "Kithulgala", lat: 6.9886, lng: 80.4158 },
  { name: "Kandy", lat: 7.2906, lng: 80.6337 },
  { name: "Sigiriya", lat: 7.957, lng: 80.7603 },
  { name: "Ella", lat: 6.8667, lng: 81.0466 },
  { name: "Nuwara Eliya", lat: 6.9497, lng: 80.7891 },
  { name: "Galle", lat: 6.0535, lng: 80.221 },
  { name: "Mirissa", lat: 5.948, lng: 80.459 },
  { name: "Yala", lat: 6.3667, lng: 81.5167 },
  { name: "Polonnaruwa", lat: 7.9403, lng: 81.0188 },
  { name: "Anuradhapura", lat: 8.3114, lng: 80.4037 },
  { name: "Trincomalee", lat: 8.5874, lng: 81.2152 },
  { name: "Rajanganaya", lat: 7.9325, lng: 80.2233 },
];

const COORD_LOOKUP = new Map(
  SRI_LANKA_DESTINATIONS.map((d) => [d.name.toLowerCase(), d])
);

export function getDestinationOptions(tour) {
  const tourDests = Array.isArray(tour?.destinations)
    ? tour.destinations.map((d) => String(d).trim()).filter(Boolean)
    : [];
  const fallbackNames = SRI_LANKA_DESTINATIONS.map((d) => d.name);

  if (tourDests.length === 0) return fallbackNames;

  const seen = new Set();
  const merged = [];
  for (const name of [...tourDests, ...fallbackNames]) {
    const key = name.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      merged.push(name);
    }
  }
  return merged;
}

export function buildMapDestinations(tour) {
  const names = getDestinationOptions(tour);
  return names.map((name, idx) => {
    const known = COORD_LOOKUP.get(name.toLowerCase());
    if (known) return { name, lat: known.lat, lng: known.lng };

    const angle = (idx * 2.39996) % (Math.PI * 2);
    const radius = 0.08 + (idx % 3) * 0.04;
    return {
      name,
      lat: 7.2906 + Math.sin(angle) * radius,
      lng: 80.6337 + Math.cos(angle) * radius,
    };
  });
}

export function findNearestDestination(lat, lng, list = SRI_LANKA_DESTINATIONS) {
  let best = list[0] || SRI_LANKA_DESTINATIONS[0];
  let bestDist = Infinity;
  for (const d of list) {
    const dist = Math.hypot(d.lat - lat, d.lng - lng);
    if (dist < bestDist) {
      bestDist = dist;
      best = d;
    }
  }
  return best;
}

export async function reverseGeocodeSriLanka(lat, lng) {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(
      lat
    )}&lon=${encodeURIComponent(lng)}&zoom=12&addressdetails=1`;
    const res = await fetch(url, {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return null;
    const data = await res.json();
    const addr = data?.address || {};
    const place =
      addr.city ||
      addr.town ||
      addr.village ||
      addr.suburb ||
      addr.county ||
      addr.state_district ||
      (data?.display_name ? String(data.display_name).split(",")[0].trim() : "");
    return place || null;
  } catch {
    return null;
  }
}

export default function DestinationMapPicker({
  selectedDestination,
  customCoords,
  locating = false,
  onSelectLocation,
  destinations = SRI_LANKA_DESTINATIONS,
  darkMode = false,
}) {
  const mapElRef = useRef(null);
  const mapRef = useRef(null);
  const markersLayerRef = useRef(null);
  const customMarkerRef = useRef(null);
  const destinationsRef = useRef(destinations);
  const onSelectRef = useRef(onSelectLocation);

  destinationsRef.current = destinations;
  onSelectRef.current = onSelectLocation;

  useEffect(() => {
    if (!mapElRef.current || mapRef.current) return;

    const map = L.map(mapElRef.current, {
      center: [7.2906, 80.6337],
      zoom: 7,
      scrollWheelZoom: false,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 18,
    }).addTo(map);

    const markersLayer = L.layerGroup().addTo(map);
    mapRef.current = map;
    markersLayerRef.current = markersLayer;

    map.on("click", async (e) => {
      const { lat, lng } = e.latlng;
      const list = destinationsRef.current?.length
        ? destinationsRef.current
        : SRI_LANKA_DESTINATIONS;
      const fallback = findNearestDestination(lat, lng, list);

      onSelectRef.current({
        name: fallback.name,
        lat,
        lng,
        isCustom: true,
        resolving: true,
      });

      const resolvedName = await reverseGeocodeSriLanka(lat, lng);
      if (resolvedName) {
        onSelectRef.current({
          name: resolvedName,
          lat,
          lng,
          isCustom: true,
          resolving: false,
        });
      }
    });

    return () => {
      map.remove();
      mapRef.current = null;
      markersLayerRef.current = null;
      customMarkerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const layer = markersLayerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();
    let activeCoords = null;

    destinations.forEach((dest) => {
      const isSelected =
        (selectedDestination || "").toLowerCase() === dest.name.toLowerCase();
      if (isSelected && !customCoords) activeCoords = [dest.lat, dest.lng];

      const marker = L.circleMarker([dest.lat, dest.lng], {
        radius: isSelected ? 11 : 7,
        color: isSelected ? "#4f46e5" : "#ffffff",
        weight: isSelected ? 3 : 2,
        fillColor: isSelected ? "#764ba2" : "#667eea",
        fillOpacity: 0.95,
      })
        .bindTooltip(dest.name, { direction: "top" })
        .addTo(layer);

      marker.on("click", (ev) => {
        L.DomEvent.stopPropagation(ev);
        onSelectRef.current({
          name: dest.name,
          lat: dest.lat,
          lng: dest.lng,
          isCustom: false,
          resolving: false,
        });
      });
    });

    if (customMarkerRef.current) {
      map.removeLayer(customMarkerRef.current);
      customMarkerRef.current = null;
    }

    if (
      customCoords &&
      typeof customCoords.lat === "number" &&
      typeof customCoords.lng === "number"
    ) {
      customMarkerRef.current = L.circleMarker([customCoords.lat, customCoords.lng], {
        radius: 12,
        color: "#ffffff",
        weight: 3,
        fillColor: "#ec4899",
        fillOpacity: 0.95,
      })
        .bindTooltip(selectedDestination || "Selected Spot", { direction: "top" })
        .addTo(map);
      activeCoords = [customCoords.lat, customCoords.lng];
    }

    if (activeCoords) {
      map.panTo(activeCoords, { animate: true });
    }
  }, [selectedDestination, customCoords, destinations]);

  return (
    <div style={{ marginTop: 12 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 8,
          marginBottom: 8,
          fontSize: 13,
          color: darkMode ? "rgba(255,255,255,0.78)" : "#4b5563",
        }}
      >
        <span>
          {locating
            ? "Finding place name in Sri Lanka..."
            : "Click any pin or anywhere in Sri Lanka to match tour & destination"}
        </span>
        <strong style={{ color: darkMode ? "#c7d2fe" : "#4338ca" }}>
          Selected: {selectedDestination || destinations[0]?.name || "Kithulgala"}
        </strong>
      </div>

      <div
        ref={mapElRef}
        style={{
          width: "100%",
          height: 290,
          borderRadius: 14,
          overflow: "hidden",
          border: darkMode
            ? "1px solid rgba(255,255,255,0.16)"
            : "1px solid rgba(102,126,234,0.28)",
          zIndex: 1,
        }}
      />
    </div>
  );
}