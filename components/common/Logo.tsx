/* eslint-disable @next/next/no-img-element -- static SVGs from /public:
   next/image adds nothing for a vector and needs a loader config for SVG. */

/**
 * The Crumb logo, from the outlined brand SVGs in `public/brand`. Never
 * rebuild the wordmark as live text.
 *
 * `tone` picks the variant for the surface the logo sits on rather than
 * following the OS colour scheme: the site is light-only, so a visitor in
 * dark mode still sees light surfaces and needs the light-surface lockup.
 */

/** Width ÷ height of the lockup's viewBox (391.54 × 73). */
const LOCKUP_RATIO = 391.54 / 73;

export function Logo({
  height = 24,
  tone = "light",
  className,
}: {
  /** Rendered height in px; width follows the artwork's aspect ratio. */
  height?: number;
  /** The surface underneath: "light" (default) or "dark". */
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <img
      src={
        tone === "dark"
          ? "/brand/crumb-lockup-dark.svg"
          : "/brand/crumb-lockup.svg"
      }
      alt="Crumb"
      width={Math.round(height * LOCKUP_RATIO)}
      height={height}
      draggable={false}
      className={["block shrink-0 select-none", className]
        .filter(Boolean)
        .join(" ")}
      style={{ height, width: "auto" }}
    />
  );
}

/** The square symbol, for spots where the full lockup can't fit. */
export function LogoMark({
  size = 24,
  className,
  decorative = false,
}: {
  size?: number;
  className?: string;
  /** Set when a visible label already says "Crumb" next to it. */
  decorative?: boolean;
}) {
  return (
    <img
      src="/brand/crumb-symbol.svg"
      alt={decorative ? "" : "Crumb"}
      aria-hidden={decorative || undefined}
      width={size}
      height={size}
      draggable={false}
      className={["block shrink-0 select-none", className]
        .filter(Boolean)
        .join(" ")}
    />
  );
}
