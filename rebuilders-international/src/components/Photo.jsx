import { useState } from "react";

/**
 * Image that fills its box (object-cover). If the photo fails to load,
 * the solid background shows instead of a broken-image icon.
 * Give it a size via className, e.g. "h-48 w-full" or "absolute inset-0".
 */
export default function Photo({ src, alt = "", className = "", imgClassName = "" }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? "" : "relative"} overflow-hidden bg-brand-ink ${className}`}>
      {src && !failed && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
        />
      )}
    </div>
  );
}
