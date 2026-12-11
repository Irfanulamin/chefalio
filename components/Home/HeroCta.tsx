"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";

/**
 * The landing page's main call to action: the site's Button at its hero
 * size (`xl`), the black key. The one touch only the landing page gets:
 * pressing it throws a few crumbs that arc up and fall (the name made
 * literal), skipped under reduced motion.
 */

const CRUMBS = Array.from({ length: 12 }, (_, i) => {
  const angle = -150 + (i / 11) * 120; // a fan pointing up
  const rad = (angle * Math.PI) / 180;
  const speed = 70 + ((i * 37) % 50);
  return {
    dx: Math.cos(rad) * speed * 1.6,
    up: Math.sin(rad) * speed,
    fall: 40 + ((i * 23) % 30),
    size: 5 + ((i * 7) % 5),
    spin: ((i * 97) % 360) - 180,
    colour: ["var(--brand-lime)", "var(--brand-forest)", "var(--brand-sage)", "var(--brand-ink)"][i % 4],
    radius: i % 3 === 0 ? "50%" : "2px",
  };
});

export function HeroCta({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const [bursts, setBursts] = useState<number[]>([]);

  const burst = () => {
    if (reduce) return;
    const id = performance.now();
    setBursts((b) => [...b, id]);
    window.setTimeout(() => setBursts((b) => b.filter((x) => x !== id)), 1000);
  };

  return (
    <Button asChild variant="secondary" size="xl" className={className}>
      <Link href={href} onPointerDown={burst}>
        {children}
        <AnimatePresence>
          {bursts.map((id) =>
            CRUMBS.map((c, i) => (
              <motion.span
                key={`${id}-${i}`}
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2"
                style={{
                  width: c.size,
                  height: c.size,
                  background: c.colour,
                  borderRadius: c.radius,
                  marginLeft: -c.size / 2,
                  marginTop: -c.size / 2,
                }}
                initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
                animate={{ x: c.dx, y: [0, c.up, c.up + c.fall + 30], rotate: c.spin, opacity: [1, 1, 0] }}
                transition={{ duration: 0.9, ease: "easeOut", y: { duration: 0.9, ease: [0.2, 0.7, 0.4, 1], times: [0, 0.4, 1] } }}
              />
            )),
          )}
        </AnimatePresence>
      </Link>
    </Button>
  );
}
