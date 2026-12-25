import { useEffect, useState } from "react";
import { FiShield, FiX } from "react-icons/fi";
import "./CookieBanner.css";

const STORAGE_KEY = "ssgi_cookie_consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const handleChoice = (choice) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Ignore storage quota / private mode restrictions
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      className="ssgi-cookie-banner"
      role="region"
      aria-label="Cookie consent preferences"
    >
      <div className="ssgi-cookie-top">
        <span className="ssgi-cookie-tag">
          <FiShield aria-hidden="true" /> {"// "}COOKIE PREFERENCES
        </span>
        <button
          type="button"
          className="ssgi-cookie-close"
          aria-label="Dismiss cookie banner"
          onClick={() => handleChoice("essential")}
        >
          <FiX />
        </button>
      </div>

      <p className="ssgi-cookie-text">
        We use essential cookies for secure session handling and analytics
        preferences to deliver a reliable experience on SSGI Analytics.
      </p>

      <div className="ssgi-cookie-actions">
        <button
          type="button"
          className="ssgi-cookie-btn primary"
          onClick={() => handleChoice("accepted")}
        >
          Accept Cookies
        </button>
        <button
          type="button"
          className="ssgi-cookie-btn secondary"
          onClick={() => handleChoice("essential")}
        >
          Essential Only
        </button>
      </div>
    </aside>
  );
}
