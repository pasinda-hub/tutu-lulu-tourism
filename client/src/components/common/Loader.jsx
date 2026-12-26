import { useState } from "react";
import "./Header.css";

export default function Loader({ label = "Loading..." }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="flex flex-col justify-center items-center h-64 gap-4"
      role="status"
      aria-live="polite"
    >
      <div className="relative flex items-center justify-center">
        {/* Outer rotating ring */}
        <div
          className="rounded-full w-24 h-24 animate-spin"
          style={{
            border: "3px dashed rgba(211, 59, 173, 0.35)",
            borderTopColor: "#7b2cbf",
          }}
        />

        {/* Centered logo badge */}
        <div
          className="tutu-logo absolute flex items-center justify-center"
          style={{
            padding: "4px 6px",
            background: "linear-gradient(90deg, #d33bad, #7b2cbf)",
          }}
        >
          {!imgError ? (
            <img
              src="/tutu-lulu-logo.png"
              alt="Tutu & Lulu"
              onError={() => setImgError(true)}
              className="tutu-logo-image"
              decoding="async"
              style={{
                width: "84px",
                height: "28px",
                animation: "none",
              }}
            />
          ) : (
            <span className="text-white text-xs font-bold whitespace-nowrap px-1">
              🌴 Tutu Lulu
            </span>
          )}
        </div>
      </div>

      {label && (
        <span className="text-sm font-medium tracking-wide opacity-80">
          {label}
        </span>
      )}
    </div>
  );
}