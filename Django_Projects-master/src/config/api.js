import axios from "axios";

// Empty string uses CRA dev proxy in development and Nginx reverse proxy in production (same-origin cookies + CSRF).
export const API_BASE_URL = (process.env.REACT_APP_API_URL || "").replace(/\/+$/, "");

let cachedCsrfToken = "";

export function getCookie(name) {
  if (typeof document === "undefined") return "";
  const match = document.cookie
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : "";
}

export async function ensureCsrfToken() {
  const cookieToken = getCookie("csrftoken");
  if (cookieToken) {
    cachedCsrfToken = cookieToken;
    return cookieToken;
  }

  try {
    const resp = await axios.get(`${API_BASE_URL}/api/auth/csrf/`, {
      withCredentials: true,
    });
    const token = resp.data?.csrfToken || getCookie("csrftoken") || "";
    if (token) {
      cachedCsrfToken = token;
    }
    return token;
  } catch {
    return cachedCsrfToken;
  }
}

export function authHeaders() {
  const token = getCookie("csrftoken") || cachedCsrfToken;
  return token ? { "X-CSRFToken": token } : {};
}

export function getBackendBaseOrigin() {
  if (API_BASE_URL) return API_BASE_URL;
  if (
    typeof window !== "undefined" &&
    window.location.port === "3000" &&
    (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
  ) {
    return `${window.location.protocol}//127.0.0.1:8000`;
  }
  return "";
}
