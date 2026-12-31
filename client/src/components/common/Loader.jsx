
import "./Loader.css";
import logo from "../../assets/tutu-lulu-logo.png";

export default function Loader({ label = "Loading..." }) {
  return (
    <div
      className="loader-container"
      role="status"
      aria-live="polite"
    >
      <div className="loader-animation">
        {/* Rotating outer ring */}
        <div className="loader-ring" />

        {/* New Tutu & Lulu logo */}
        <div className="loader-logo">
          <img
            src={logo}
            alt="Tutu & Lulu"
            className="loader-logo-image"
            decoding="async"
          />
        </div>
      </div>

      {label && (
        <span className="loader-label">
          {label}
        </span>
      )}
    </div>
  );
}
