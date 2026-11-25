import fallbackBanner from "../images/about-banner.jpg";

/**
 * Replaces a failed external image source once with a bundled local fallback.
 * @param {React.SyntheticEvent<HTMLImageElement>} event
 */
export function applyFallbackImage(event) {
  const img = event.currentTarget;
  img.onerror = null;
  img.src = fallbackBanner;
}
