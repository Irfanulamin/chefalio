import type { CSSProperties } from "react";

/**
 * One spacing rhythm for every landing section, so no two sections drift
 * apart. Change it here, not per section.
 *
 * - SECTION_Y: vertical padding of every section. Two neighbours therefore
 *   always sit 2x this apart (160px mobile, 256px desktop).
 * - HEAD_GAP: heading block to the section's content (56px / 80px).
 * - CONTAINER: the shared content width and side padding.
 * - H2: the section heading, identical everywhere.
 */
export const SECTION_Y = "py-20 md:py-32";
export const HEAD_GAP = "mt-14 md:mt-20";
export const CONTAINER = "mx-auto w-full max-w-7xl px-5 md:px-8";

export const H2: CSSProperties = {
  color: "var(--cs-text-primary)",
  fontSize: "clamp(2rem, 4vw, 3.25rem)",
  lineHeight: 1.04,
  letterSpacing: "-0.04em",
};
