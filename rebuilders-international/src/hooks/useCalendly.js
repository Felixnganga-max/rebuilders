import { useCallback } from "react";

const SCRIPT_SRC = "https://assets.calendly.com/assets/external/widget.js";
const CSS_HREF = "https://assets.calendly.com/assets/external/widget.css";

function loadAssets() {
  return new Promise((resolve, reject) => {
    if (window.Calendly) return resolve(window.Calendly);
    if (!document.querySelector(`link[href="${CSS_HREF}"]`)) {
      const l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = CSS_HREF;
      document.head.appendChild(l);
    }
    const s = document.createElement("script");
    s.src = SCRIPT_SRC;
    s.async = true;
    s.onload = () => resolve(window.Calendly);
    s.onerror = reject;
    document.body.appendChild(s);
  });
}

/** Opens Calendly's popup widget; falls back to a new tab if it cannot load. */
export default function useCalendly() {
  const open = useCallback(async (url) => {
    if (!url) {
      window.location.assign("/contact"); // no Calendly link set yet: send them to the contact page
      return;
    }
    try {
      const Calendly = await loadAssets();
      Calendly.initPopupWidget({ url });
    } catch {
      window.open(url, "_blank", "noopener");
    }
  }, []);
  return { open };
}
