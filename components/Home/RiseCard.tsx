"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * The landing page's card: white, 28px radius, a light contact shadow. It
 * arrives once, when its section says `play`: it tilts up out of a soft
 * blur and settles, `delay` after its neighbours, so a row of cards comes
 * in left to right. The blur filter is dropped once it lands, so the text
 * inside rests crisp. Reduced motion: a short fade, no travel.
 */
export function RiseCard({
  play,
  delay,
  className = "",
  children,
}: {
  play: boolean;
  delay: number;
  className?: string;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <div style={{ perspective: 1200 }} className={className}>
      <motion.article
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 70, rotateX: 22, scale: 0.95, filter: "blur(10px)" }}
        animate={
          play
            ? reduce
              ? { opacity: 1 }
              : { opacity: 1, y: 0, rotateX: 0, scale: 1, filter: "blur(0px)", transitionEnd: { filter: "none" } }
            : undefined
        }
        transition={
          reduce
            ? { duration: 0.2 }
            : { type: "spring", bounce: 0.22, duration: 1, delay, filter: { duration: 0.5, delay } }
        }
        className="flex h-full flex-col rounded-[28px] p-6 md:p-7"
        style={{
          transformOrigin: "50% 100%",
          background: "var(--brand-white)",
          border: "1px solid var(--cs-border-subtle)",
          boxShadow: "0 1px 2px rgb(17 17 16 / 0.04), 0 12px 24px -18px rgb(27 58 36 / 0.18)",
        }}
      >
        {children}
      </motion.article>
    </div>
  );
}
