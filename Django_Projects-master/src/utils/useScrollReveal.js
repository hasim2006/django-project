import { useEffect } from "react";

/**
 * Observes `.reveal-blur` elements inside a container (or document) and adds
 * `.is-visible` when intersecting the viewport, mimicking editorial blur-fade reveals.
 * Falls back immediately in environments without IntersectionObserver (e.g. Jest/SSR).
 */
export function useScrollReveal(deps = []) {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll(".reveal-blur"));
    if (!nodes.length) return undefined;

    if (typeof window === "undefined" || typeof window.IntersectionObserver !== "function") {
      nodes.forEach((el) => el.classList.add("is-visible"));
      return undefined;
    }

    const observer = new window.IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
    );

    nodes.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add("is-visible");
      } else {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
