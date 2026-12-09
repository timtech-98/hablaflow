import { useId } from "react";

/**
 * Rubber stamp „HECHO“ for a completed scene (UI-003): double ring, text on a
 * circular path and an uneven ink mask so it reads as pressed ink, not as a
 * CSS circle. Decorative by default; pass `label` when the stamp is the only
 * carrier of the "done" state.
 */
export default function Stamp({
  size = "sm",
  animate = false,
  label,
  cut = "#ffffff",
}: {
  size?: "xs" | "sm" | "lg";
  animate?: boolean;
  label?: string;
  /** Poster color knocked out of the ink band behind „HECHO“. */
  cut?: string;
}) {
  const id = useId().replace(/:/g, "");
  const px = size === "lg" ? 148 : size === "xs" ? 46 : 76;

  return (
    <svg
      width={px}
      height={px}
      viewBox="0 0 120 120"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`pointer-events-none shrink-0 -rotate-12 overflow-visible ${animate ? "animate-stamp" : ""}`}
    >
      <defs>
        <filter id={`ink-${id}`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="noise" />
          <feColorMatrix
            in="noise"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.3 1.75"
            result="speckle"
          />
          <feComposite in="SourceGraphic" in2="speckle" operator="in" result="inked" />
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="1" seed="3" result="warp" />
          <feDisplacementMap in="inked" in2="warp" scale="2.2" />
        </filter>
        <path id={`arc-top-${id}`} d="M 27 60 A 33 33 0 0 1 93 60" />
        <path id={`arc-bottom-${id}`} d="M 20 60 A 40 40 0 0 0 100 60" />
      </defs>
      <g filter={`url(#ink-${id})`} fill="currentColor" stroke="currentColor" opacity="0.92">
        <circle cx="60" cy="60" r="55" fill="none" strokeWidth="5" />
        <circle cx="60" cy="60" r="46" fill="none" strokeWidth="1.8" />
        {size === "lg" && (
          <text fontSize="10" fontWeight="800" stroke="none" style={{ fontStretch: "75%" }}>
            <textPath
              href={`#arc-top-${id}`}
              startOffset="50%"
              textAnchor="middle"
              textLength="64"
              lengthAdjust="spacingAndGlyphs"
            >
              HABLAFLOW
            </textPath>
          </text>
        )}
        <rect x="8" y="47" width="104" height="27" fill="currentColor" stroke="none" />
        <text
          x="60"
          y="68.5"
          textAnchor="middle"
          fontSize="24"
          fontWeight="900"
          letterSpacing="1"
          fill={cut}
          stroke="none"
          style={{ fontStretch: "62%" }}
        >
          HECHO
        </text>
        {size === "lg" && (
          <text fontSize="9" fontWeight="800" stroke="none" style={{ fontStretch: "75%" }}>
            <textPath
              href={`#arc-bottom-${id}`}
              startOffset="50%"
              textAnchor="middle"
              textLength="44"
              lengthAdjust="spacingAndGlyphs"
            >
              ESCENA
            </textPath>
          </text>
        )}
      </g>
    </svg>
  );
}
