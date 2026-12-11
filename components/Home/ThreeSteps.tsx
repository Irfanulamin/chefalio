"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { CheckIcon, EnvelopeSimpleIcon } from "@phosphor-icons/react/dist/ssr";
import { CONTAINER, H2, HEAD_GAP, SECTION_Y } from "./section";
import { MaskedWords } from "./reveal";
import { RiseCard } from "./RiseCard";
import { DISHES, cld } from "./imagery";

/**
 * How it works, from the chef's side, matching the hero ("Run your kitchen
 * like a business"): publish a recipe, sell a cookbook, grow an audience.
 *
 * Same card language as the hero's analytics cards: white, 28px radius,
 * a light contact shadow, one small product slice each. When the section
 * scrolls in, the cards arrive once, left to right, each tilting up out of
 * a soft blur; a card's slice plays once after the card has landed.
 * Nothing loops. Reduced motion shows every card finished and still.
 */

const INK = "var(--cs-text-primary)";
const INK2 = "var(--cs-text-secondary)";
const INK3 = "var(--cs-text-tertiary)";
const LINE = "1px solid var(--cs-border-subtle)";

const CARD_GAP = 0.25;
const SLICE_AFTER = 0.6; // a slice starts once its card has settled

const dish = (name: string) => DISHES.find((d) => d.name === name)!;

/* ── Shared ─────────────────────────────────────────────────────── */

function CountUp({ to, play, delay }: { to: number; play: boolean; delay: number }) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (reduce || !play) return;
    const c = animate(0, to, { duration: 1.1, delay, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [to, play, delay, reduce]);
  return <>{(reduce ? to : n).toLocaleString("en-US")}</>;
}

/** A curve through the points (Catmull-Rom as cubic Béziers), no corners. */
function smooth(pts: readonly (readonly [number, number])[]) {
  const f = (n: number) => n.toFixed(1);
  let d = `M${f(pts[0][0])},${f(pts[0][1])}`;
  for (let k = 0; k < pts.length - 1; k++) {
    const p0 = pts[k - 1] ?? pts[k];
    const p1 = pts[k];
    const p2 = pts[k + 1];
    const p3 = pts[k + 2] ?? p2;
    d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)},${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)},${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])},${f(p2[1])}`;
  }
  return d;
}

/* ── Slices ─────────────────────────────────────────────────────── */

/** 1 · Publish it: a recipe in the studio editor, going live. */
function PublishSlice({ play, delay }: { play: boolean; delay: number }) {
  const reduce = useReducedMotion();
  const d = dish("Kabuli pulao");
  const [live, setLive] = useState(false);
  useEffect(() => {
    if (reduce || !play) return;
    const t = window.setTimeout(() => setLive(true), (delay + 0.9) * 1000);
    return () => window.clearTimeout(t);
  }, [play, delay, reduce]);
  const on = reduce || live;

  return (
    <div className="w-full">
      <div className="flex items-center gap-3">
        <span className="relative size-14 shrink-0 overflow-hidden rounded-2xl">
          <Image src={cld(d.id, { w: 140, h: 140 })} alt="" fill sizes="56px" className="object-cover" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-[16px] font-semibold tracking-tight" style={{ color: INK }}>{d.name}</p>
          <p className="text-[12px]" style={{ color: INK3 }}>6 steps · 9 ingredients</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {["Rice", "Lamb", "Advanced"].map((t, k) => (
          <motion.span
            key={t}
            initial={reduce ? false : { opacity: 0, scale: 0.8 }}
            animate={play ? { opacity: 1, scale: 1 } : undefined}
            transition={{ type: "spring", bounce: 0.45, duration: 0.5, delay: delay + k * 0.08 }}
            className="rounded-full px-2.5 py-1 text-[12px] font-medium"
            style={{ background: "var(--brand-mist)", color: INK2, border: LINE }}
          >
            {t}
          </motion.span>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-between rounded-2xl px-3 py-2.5" style={{ background: "var(--brand-mist)" }}>
        <span className="text-[13px]" style={{ color: INK2 }}>{on ? "Live on your profile" : "Ready to publish"}</span>
        <motion.span
          layout
          className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold"
          style={on ? { background: "var(--brand-lime)", color: "var(--brand-forest)" } : { background: "var(--brand-ink)", color: "var(--brand-white)" }}
          transition={{ type: "spring", bounce: 0.4, duration: 0.5 }}
        >
          {on && <CheckIcon size={12} weight="bold" />}
          {on ? "Published" : "Publish"}
        </motion.span>
      </div>
    </div>
  );
}

/** 2 · Sell it: recipes become a cookbook, and the first sale lands. */
function SellSlice({ play, delay }: { play: boolean; delay: number }) {
  const reduce = useReducedMotion();
  const covers = ["Chicken karahi", "Lamb plov", "Kabuli pulao"].map(dish);
  return (
    <div className="w-full">
      <div className="flex items-center gap-4">
        <div className="relative h-[92px] w-[96px] shrink-0">
          {covers.map((c, k) => (
            <motion.span
              key={c.id}
              className="absolute top-0 h-[92px] w-[68px] overflow-hidden rounded-lg"
              style={{ left: k * 14, zIndex: k, boxShadow: "0 8px 16px -8px rgb(17 17 16 / 0.45)" }}
              initial={reduce ? false : { opacity: 0, x: -18, rotate: -8 }}
              animate={play ? { opacity: 1, x: 0, rotate: (k - 1) * 4 } : undefined}
              transition={{ type: "spring", bounce: 0.35, duration: 0.7, delay: delay + k * 0.1 }}
            >
              <Image src={cld(c.id, { w: 140, h: 190 })} alt="" fill sizes="68px" className="object-cover" />
            </motion.span>
          ))}
        </div>
        <div>
          <p className="text-[16px] font-semibold tracking-tight" style={{ color: INK }}>Weeknight Curry</p>
          <p className="text-[12px]" style={{ color: INK3 }}>12 recipes · cookbook</p>
          <p className="mt-1.5 text-[20px] font-semibold tabular-nums tracking-tight" style={{ color: INK }}>$24</p>
        </div>
      </div>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 14, scale: 0.96 }}
        animate={play ? { opacity: 1, y: 0, scale: 1 } : undefined}
        transition={{ type: "spring", bounce: 0.4, duration: 0.6, delay: delay + 0.7 }}
        className="mt-5 flex items-center gap-3 rounded-2xl px-3 py-2.5"
        style={{ background: "var(--brand-ink)" }}
      >
        <span className="flex size-8 items-center justify-center rounded-full" style={{ background: "var(--brand-lime)", color: "var(--brand-forest)" }}>
          <EnvelopeSimpleIcon size={15} weight="bold" />
        </span>
        <span className="text-[12.5px] leading-tight" style={{ color: "var(--brand-white)" }}>
          <b className="font-semibold">New sale · $24.00</b>
          <br />
          <span style={{ color: "color-mix(in oklab, var(--brand-white) 60%, transparent)" }}>Sent to Priya&apos;s inbox</span>
        </span>
      </motion.div>
    </div>
  );
}

/** 3 · Grow it: followers climbing on a smooth line. */
const GROWTH = [0.3, 0.34, 0.33, 0.42, 0.46, 0.5, 0.49, 0.6, 0.66, 0.72, 0.8, 0.92];

function GrowSlice({ play, delay }: { play: boolean; delay: number }) {
  const reduce = useReducedMotion();
  const W = 300;
  const H = 78;
  const pts = GROWTH.map((v, k) => [(k / (GROWTH.length - 1)) * W, H - v * H] as const);
  const line = smooth(pts);
  return (
    <div className="w-full">
      <p className="text-[13px]" style={{ color: INK2 }}>Followers</p>
      <div className="mt-0.5 flex items-center gap-2.5">
        <p className="text-[30px] font-semibold leading-none tabular-nums tracking-[-0.03em]" style={{ color: INK }}>
          <CountUp to={1284} play={play} delay={delay} />
        </p>
        <motion.span
          initial={reduce ? false : { opacity: 0, scale: 0.5 }}
          animate={play ? { opacity: 1, scale: 1 } : undefined}
          transition={{ type: "spring", bounce: 0.5, duration: 0.5, delay: delay + 1 }}
          className="rounded-full px-2 py-0.5 text-[12px] font-semibold tabular-nums"
          style={{ background: "var(--brand-sage)", color: "var(--brand-forest)" }}
        >
          +96
        </motion.span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="mt-4 block w-full overflow-visible" style={{ height: H }} aria-hidden>
        <defs>
          <linearGradient id="steps-grow" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#a7d129" stopOpacity="0.4" />
            <stop offset="1" stopColor="#a7d129" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d={`${line} L${W},${H} L0,${H} Z`}
          fill="url(#steps-grow)"
          initial={reduce ? false : { opacity: 0 }}
          animate={play ? { opacity: 1 } : undefined}
          transition={{ duration: 0.6, delay: delay + 0.5 }}
        />
        <motion.path
          d={line}
          fill="none"
          stroke="#1b3a24"
          strokeWidth="2"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={reduce ? false : { pathLength: 0 }}
          animate={play ? { pathLength: 1 } : undefined}
          transition={{ duration: 0.9, delay, ease: [0.3, 0.7, 0.4, 1] }}
        />
      </svg>
    </div>
  );
}

/* ── Section ───────────────────────────────────────────────────── */

const STEPS = [
  { title: "Publish it.", line: "Write a recipe once. It goes live on your profile, free for anyone to cook.", Slice: PublishSlice },
  { title: "Sell it.", line: "Bundle your best recipes into a cookbook. Every sale lands in the buyer's inbox.", Slice: SellSlice },
  { title: "Grow it.", line: "Followers, loves and sales in one studio, so you know what to cook next.", Slice: GrowSlice },
];

function StepCard({ i, play, step }: { i: number; play: boolean; step: (typeof STEPS)[number] }) {
  const at = i * CARD_GAP;
  const { Slice } = step;
  return (
    <RiseCard play={play} delay={at}>
      <div className="flex min-h-[188px] items-center">
        <Slice play={play} delay={at + SLICE_AFTER} />
      </div>
      <div className="mt-6 pt-6" style={{ borderTop: LINE }}>
        <h3 className="font-semibold" style={{ color: INK, fontSize: "clamp(1.5rem, 2.2vw, 1.875rem)", letterSpacing: "-0.035em", lineHeight: 1.1 }}>
          {step.title}
        </h3>
        <p className="mt-2.5 max-w-[34ch] text-base leading-relaxed" style={{ color: INK2 }}>
          {step.line}
        </p>
      </div>
    </RiseCard>
  );
}

export function ThreeSteps() {
  const ref = useRef<HTMLDivElement>(null);
  const play = useInView(ref, { once: true, amount: 0.3 });
  return (
    <section id="how-it-works" className={SECTION_Y}>
      <div className={CONTAINER}>
        <MaskedWords text="Three steps. That’s it." className="font-semibold" style={H2} />
        <div ref={ref} className={`${HEAD_GAP} grid grid-cols-1 gap-4 md:grid-cols-3`}>
          {STEPS.map((step, i) => (
            <StepCard key={step.title} i={i} play={play} step={step} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ThreeSteps;
