"use client";

/**
 * The landing hero. Chef first: "Run your kitchen like a business", with
 * "Open your studio" as the main action and "Browse recipes" as the home
 * cook's way in. Big centred type on a fine dot grid over a softened
 * aurora, then three Chef Studio analytics cards (revenue, top cookbooks,
 * engagement), the order the line under the headline names them.
 *
 * Everything enters once on load: the headline word by word, the line, the
 * buttons, then the cards one by one from the left, each tilting up out of
 * a soft blur, counting up its number, then drawing its chart. Nothing
 * loops. Reduced motion shows the finished state.
 */

import Link from "next/link";
import { useEffect, useState } from "react";
import { animate, motion, useReducedMotion } from "framer-motion";
import Aurora from "@/components/Aurora";
import { Button } from "@/components/ui/button";
import { MaskedWords } from "@/components/Home/reveal";
import { SPRING } from "@/components/Home/motion";

const INK = "var(--cs-text-primary)";
const INK2 = "var(--cs-text-secondary)";
const INK3 = "var(--cs-text-tertiary)";
const LINE = "1px solid var(--cs-border-subtle)";

function enter(reduce: boolean | null, delay: number) {
  return {
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 16 },
    animate: reduce ? { opacity: 1 } : { opacity: 1, y: 0 },
    transition: reduce ? { duration: 0.2 } : { ...SPRING.soft, delay },
  };
}

/* ── Cards ───────────────────────────────────────────────────────
   Apple-quiet: one label, one number, one picture. No rows, no extra
   figures. On the first screen they arrive once, one after another, left
   to right, each rising from below; a card's chart draws only after the
   card itself has landed. Nothing loops. */

const FIRST_CARD = 1.0; // after the headline, line and buttons
const CARD_GAP = 0.28;
const cardDelay = (i: number) => FIRST_CARD + i * CARD_GAP;
const chartDelay = (i: number) => cardDelay(i) + 0.55;

/** Counts from 0 to `to` once, starting at `delay`. */
function CountUp({
  to,
  delay,
  prefix = "",
  suffix = "",
}: {
  to: number;
  delay: number;
  prefix?: string;
  suffix?: string;
}) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const controls = animate(0, to, {
      duration: 1.1,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [to, delay, reduce]);
  return (
    <>
      {prefix}
      {(reduce ? to : n).toLocaleString("en-US")}
      {suffix}
    </>
  );
}

function Card({
  i,
  label,
  value,
  prefix,
  suffix,
  delta,
  children,
}: {
  i: number;
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  delta?: string;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const at = cardDelay(i);
  return (
    <div style={{ perspective: 1200 }}>
      <motion.div
        // Tilts up out of a soft blur and settles: one gesture per card.
        initial={
          reduce
            ? { opacity: 0 }
            : {
                opacity: 0,
                y: 70,
                rotateX: 24,
                scale: 0.94,
                filter: "blur(10px)",
              }
        }
        animate={
          reduce
            ? { opacity: 1 }
            : { opacity: 1, y: 0, rotateX: 0, scale: 1, filter: "blur(0px)", transitionEnd: { filter: "none" } }
        }
        transition={
          reduce
            ? { duration: 0.2 }
            : {
                type: "spring",
                bounce: 0.22,
                duration: 1,
                delay: at,
                filter: { duration: 0.5, delay: at },
              }
        }
        style={{
          transformOrigin: "50% 100%",
          background: "var(--brand-white)",
          border: LINE,
          boxShadow:
            "0 1px 2px rgb(17 17 16 / 0.04), 0 12px 24px -18px rgb(27 58 36 / 0.18)",
        }}
        className="relative flex h-full flex-col overflow-hidden rounded-[28px] p-6"
      >
        <p className="text-[14px] font-medium" style={{ color: INK2 }}>
          {label}
        </p>
        <div className="mt-1 flex items-center gap-2.5">
          <p
            className="text-[34px] font-semibold leading-none tabular-nums tracking-[-0.03em]"
            style={{ color: INK }}
          >
            <CountUp
              to={value}
              delay={at + 0.25}
              prefix={prefix}
              suffix={suffix}
            />
          </p>
          {delta && (
            <motion.span
              initial={reduce ? false : { opacity: 0, scale: 0.5, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                type: "spring",
                bounce: 0.5,
                duration: 0.5,
                delay: at + 1.1,
              }}
            >
              <Delta v={delta} />
            </motion.span>
          )}
        </div>
        <div className="mt-6">{children}</div>
      </motion.div>
    </div>
  );
}

const wave = (n: number, base: number, slope: number, seed: number) =>
  Array.from({ length: n }, (_, i) =>
    Math.max(
      0.12,
      base +
        i * slope +
        Math.sin(i * 0.9 + seed) * 0.09 +
        Math.sin(i * 0.4 + seed * 2) * 0.05,
    ),
  );

/** A curve through the points (Catmull-Rom as cubic Béziers), no corners. */
function smooth(pts: readonly (readonly [number, number])[]) {
  const f = (n: number) => n.toFixed(1);
  let d = `M${f(pts[0][0])},${f(pts[0][1])}`;
  for (let k = 0; k < pts.length - 1; k++) {
    const p0 = pts[k - 1] ?? pts[k];
    const p1 = pts[k];
    const p2 = pts[k + 1];
    const p3 = pts[k + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${f(c1[0])},${f(c1[1])} ${f(c2[0])},${f(c2[1])} ${f(p2[0])},${f(p2[1])}`;
  }
  return d;
}

function Line({
  data,
  id,
  delay,
}: {
  data: number[];
  id: string;
  delay: number;
}) {
  const reduce = useReducedMotion();
  const W = 300;
  const H = 72;
  const max = Math.max(...data) * 1.1;
  const pts = data.map(
    (v, k) => [(k / (data.length - 1)) * W, H - (v / max) * H] as const,
  );
  const line = smooth(pts);
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      className="block w-full overflow-visible"
      style={{ height: H }}
      aria-hidden
    >
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#a7d129" stopOpacity="0.4" />
          <stop offset="1" stopColor="#a7d129" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={`${line} L${W},${H} L0,${H} Z`}
        fill={`url(#${id})`}
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: delay + 0.5 }}
      />
      <motion.path
        d={line}
        fill="none"
        stroke="#1b3a24"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, delay, ease: [0.3, 0.7, 0.4, 1] }}
      />
    </svg>
  );
}

function Delta({ v }: { v: string }) {
  return (
    <span
      className="rounded-full px-2 py-0.5 text-[12px] font-semibold tabular-nums"
      style={{ background: "var(--brand-sage)", color: "var(--brand-forest)" }}
    >
      {v}
    </span>
  );
}

/** Revenue: the 30-day line. */
function RevenueBody({ delay }: { delay: number }) {
  return (
    <div className="relative">
      <Line id="revenue" data={wave(12, 0.45, 0.06, 3)} delay={delay} />
      <div
        className="mt-2 flex justify-between font-mono text-[10px]"
        style={{ color: INK3 }}
      >
        <span>Nov 11</span>
        <span>Dec 10</span>
      </div>
    </div>
  );
}

/** Top cookbooks by sales: a ranked list, each bar against the best seller. */
const TOP = [
  { t: "Weeknight Curry", n: 18 },
  { t: "Rice & Pilaf", n: 14 },
  { t: "Sweet Finishes", n: 11 },
];

function TopBody({ delay }: { delay: number }) {
  const reduce = useReducedMotion();
  return (
    <ul className="space-y-3.5">
      {TOP.map((c, k) => (
        <li key={c.t}>
          <div className="flex justify-between text-[13px]">
            <span className="font-medium" style={{ color: INK }}>
              {c.t}
            </span>
            <span className="tabular-nums" style={{ color: INK2 }}>
              {c.n} sold
            </span>
          </div>
          <div
            className="mt-1.5 h-1.5 overflow-hidden rounded-full"
            style={{ background: "var(--brand-mist)" }}
          >
            <motion.span
              className="block h-full rounded-full"
              style={{
                background:
                  k === 0 ? "var(--brand-forest)" : "var(--brand-lime)",
                width: `${(c.n / TOP[0].n) * 100}%`,
                transformOrigin: "left",
              }}
              initial={reduce ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                type: "spring",
                bounce: 0.35,
                duration: 0.8,
                delay: delay + k * 0.12,
              }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Engagement: loves and saves per day, two series side by side. */
const DAYS = [
  { d: "M", l: 220, s: 90 },
  { d: "T", l: 260, s: 110 },
  { d: "W", l: 240, s: 100 },
  { d: "T", l: 310, s: 130 },
  { d: "F", l: 350, s: 150 },
  { d: "S", l: 420, s: 170 },
  { d: "S", l: 340, s: 120 },
];

function EngagementBody({ delay }: { delay: number }) {
  const reduce = useReducedMotion();
  const max = Math.max(...DAYS.map((x) => x.l));
  const bar = (v: number, colour: string, k: number, j: number) => (
    <motion.span
      className="w-full rounded-[3px]"
      style={{
        background: colour,
        height: `${(v / max) * 100}%`,
        transformOrigin: "bottom",
      }}
      initial={reduce ? false : { scaleY: 0 }}
      animate={{ scaleY: 1 }}
      transition={{
        type: "spring",
        bounce: 0.4,
        duration: 0.7,
        delay: delay + k * 0.05 + j * 0.03,
      }}
    />
  );
  return (
    <div>
      <div className="flex h-[72px] items-end gap-2">
        {DAYS.map((x, k) => (
          <span key={k} className="flex h-full flex-1 items-end gap-0.5">
            {bar(x.l, "var(--brand-forest)", k, 0)}
            {bar(x.s, "var(--brand-lime)", k, 1)}
          </span>
        ))}
      </div>
      <div className="mt-2 flex gap-2">
        {DAYS.map((x, k) => (
          <span
            key={k}
            className="flex-1 text-center font-mono text-[10px]"
            style={{ color: INK3 }}
          >
            {x.d}
          </span>
        ))}
      </div>
      <div className="mt-3 flex gap-4 text-[12px]" style={{ color: INK2 }}>
        <span className="flex items-center gap-1.5">
          <span
            className="size-2 rounded-full"
            style={{ background: "var(--brand-forest)" }}
          />
          Loves
        </span>
        <span className="flex items-center gap-1.5">
          <span
            className="size-2 rounded-full"
            style={{ background: "var(--brand-lime)" }}
          />
          Saves
        </span>
      </div>
    </div>
  );
}

/* ── Hero ──────────────────────────────────────────────────────── */

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative isolate flex min-h-svh flex-col justify-center overflow-x-clip pb-20 pt-32"
      style={{ background: "var(--brand-white)" }}
    >
      {/* Aurora, softened, under a fine dot grid that fades at the edges */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full"
        style={{ opacity: 0.55 }}
      >
        <Aurora
          colorStops={["#dcebb4", "#a7d129", "#1b3a24"]}
          lightMode
          amplitude={1.1}
          blend={0.5}
          speed={0.5}
          height={0.55}
          layers={1}
          dpr={0.5}
          mouseInteraction={false}
          glow={0.7}
          opacity={1}
          brightness={1.2}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-1/2"
          style={{
            background:
              "linear-gradient(to bottom in oklch, transparent, var(--brand-white))",
          }}
        />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(rgb(17 17 16 / 0.16) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 45%, #000 30%, transparent 80%)",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 45%, #000 30%, transparent 80%)",
        }}
      />

      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <MaskedWords
            as="h1"
            text="Run your kitchen like a business."
            trigger="mount"
            delay={0.2}
            stagger={0.06}
            className="font-semibold [text-wrap:balance]"
            style={{
              color: INK,
              fontSize: "clamp(3rem, 8vw, 6rem)",
              lineHeight: 1.0,
              letterSpacing: "-0.05em",
            }}
          />
          <motion.p
            {...enter(reduce, 0.6)}
            className="mx-auto mt-5 max-w-[46ch] text-[17px] leading-relaxed md:text-lg"
            style={{ color: INK2, letterSpacing: "-0.01em" }}
          >
            Publish, sell and grow. Your revenue, cookbooks and audience in one
            clean studio.
          </motion.p>
          <motion.div
            {...enter(reduce, 0.7)}
            className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:justify-center"
          >
            <Button
              asChild
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              <Link href="/apply-chef">Open your studio</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
            >
              <Link href="/recipes">Browse recipes</Link>
            </Button>
          </motion.div>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-4 text-left md:grid-cols-3">
          <Card
            i={0}
            label="Revenue · 30 days"
            value={1296}
            prefix="$"
            delta="+18%"
          >
            <RevenueBody delay={chartDelay(0)} />
          </Card>
          <Card
            i={1}
            label="Top cookbooks"
            value={43}
            suffix=" sold"
            delta="+12"
          >
            <TopBody delay={chartDelay(1)} />
          </Card>
          <Card i={2} label="Engagement · 7 days" value={2140} delta="+9%">
            <EngagementBody delay={chartDelay(2)} />
          </Card>
        </div>
      </div>
    </section>
  );
}

export default Hero;
