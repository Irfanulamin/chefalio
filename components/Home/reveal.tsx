"use client";

import type { CSSProperties, ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EASE_ARRAY, SPRING } from "@/lib/motion";

/**
 * The landing page's one entrance vocabulary, so every section arrives the
 * same way the hero does:
 *
 * - `MaskedWords`: a heading rises word by word out of a soft blur.
 * - `Reveal`: a block fades and rises a little into place.
 *
 * The hero plays on load (`trigger="mount"`); every other section plays
 * once, as it scrolls into view. Opacity and transform only. Reduced
 * motion gets a short plain fade, no travel.
 */

type Trigger = "mount" | "view";

/** Fires a little before the block is fully in, and only once. */
const VIEWPORT = { once: true, amount: 0.35 } as const;

function play(trigger: Trigger, to: Record<string, string | number>) {
  return trigger === "mount"
    ? { animate: to }
    : { whileInView: to, viewport: VIEWPORT };
}

export function MaskedWords({
  text,
  as: Tag = "h2",
  id,
  className,
  style,
  trigger = "view",
  delay = 0,
  stagger = 0.07,
}: {
  text: string;
  as?: "h1" | "h2";
  id?: string;
  className?: string;
  style?: CSSProperties;
  trigger?: Trigger;
  delay?: number;
  stagger?: number;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const MotionTag = Tag === "h1" ? motion.h1 : motion.h2;

  return (
    // The heading owns the trigger and hands it down through variants, so
    // all the words start on one clock instead of each watching the
    // viewport on its own.
    <MotionTag
      id={id}
      aria-label={text}
      className={className}
      style={style}
      initial="hidden"
      variants={{ hidden: {}, shown: {} }}
      {...(trigger === "mount"
        ? { animate: "shown" }
        : { whileInView: "shown", viewport: VIEWPORT })}
    >
      {words.map((word, i) => (
        <span key={i} aria-hidden>
          {/* No clipping mask: a hard mask edge cuts letters mid-move and
              reads as jagged. Each word fades and rises a little out of a
              soft blur instead, and the filter is dropped entirely once it
              lands, so the resting text is plain crisp text. */}
          <motion.span
            className="inline-block"
            variants={{
              hidden: reduce ? { opacity: 0 } : { opacity: 0, y: "0.35em", filter: "blur(8px)" },
              shown: reduce
                ? { opacity: 1 }
                : { opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } },
            }}
            transition={
              reduce
                ? { duration: 0.2 }
                : {
                    duration: 0.8,
                    ease: EASE_ARRAY,
                    delay: delay + i * stagger,
                    filter: { duration: 0.55, ease: "easeOut", delay: delay + i * stagger },
                  }
            }
          >
            {word}
          </motion.span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </MotionTag>
  );
}

export function Reveal({
  children,
  className,
  style,
  trigger = "view",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  trigger?: Trigger;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      style={style}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
      {...play(trigger, reduce ? { opacity: 1 } : { opacity: 1, y: 0 })}
      transition={reduce ? { duration: 0.2 } : { ...SPRING.soft, delay }}
    >
      {children}
    </motion.div>
  );
}
