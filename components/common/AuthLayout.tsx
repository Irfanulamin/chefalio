"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Header } from "@/components/common/Header";
import { STAGE_BG } from "@/components/common/AuthStage";

interface AuthLayoutProps {
  /** Page heading. Say what this screen does, plainly. */
  title: string;
  /** One short line under the heading. */
  subtitle?: React.ReactNode;
  /** The form itself. */
  children: React.ReactNode;
  /** The way out to the other auth screen, under the form. */
  footer?: React.ReactNode;
  /** The interactive panel on the right (see AuthStage). Leave it out and
      the form sits alone, centred: forgot and reset password need nothing else. */
  stage?: React.ReactNode;
  /** Show the stage under the form on small screens too. Off for the
      purely illustrative ones, on when the stage holds real actions. */
  stageOnMobile?: boolean;
  /** "tall" makes the stage a narrow, phone-shaped panel. */
  stageShape?: "wide" | "tall";
  /** The stage brings its own surface (the sign-in flip card), so skip the panel. */
  stageBare?: boolean;
}

/**
 * The shell every auth screen sits in, built from the landing page's
 * vocabulary: the same header, a white page with a soft sage light at the
 * top, a big tight heading, pill buttons. Form on the left; on the right a
 * rounded forest "stage" that holds one small interactive
 * piece per screen (demo roles, a live profile card, a mail preview, a
 * password checklist, a verify mark), on a dark forest panel.
 */
export default function AuthLayout({
  title,
  subtitle,
  children,
  footer,
  stage,
  stageOnMobile = false,
  stageShape = "wide",
  stageBare = false,
}: AuthLayoutProps) {
  const reduce = useReducedMotion();
  const enter = (delay: number) =>
    reduce
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.2 } }
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { type: "spring" as const, bounce: 0, duration: 0.6, delay },
        };

  return (
    <div
      className="min-h-svh"
      style={{
        background:
          "radial-gradient(70% 40% at 50% 0% in oklch, color-mix(in oklch, var(--brand-sage) 60%, transparent), transparent 70%), var(--brand-white)",
      }}
    >
      <Header />

      <main className={`mx-auto grid min-h-svh w-full max-w-6xl items-center gap-10 px-5 pb-16 pt-32 md:px-8 lg:gap-16 lg:pt-36 ${stage ? "lg:grid-cols-2" : ""}`}>
        {/* ── Form ─────────────────────────────────────────────── */}
        <motion.div {...enter(0)} className={`w-full max-w-md justify-self-center ${stage ? "lg:justify-self-start" : ""}`}>
          <h1
            className="font-semibold"
            style={{
              color: "var(--cs-text-primary)",
              fontSize: "clamp(2.25rem, 4.5vw, 3.25rem)",
              lineHeight: 1.04,
              letterSpacing: "-0.04em",
            }}
          >
            {title}
          </h1>
          {subtitle && (
            <div className="mt-3 text-base md:text-lg" style={{ color: "var(--cs-text-secondary)" }}>
              {subtitle}
            </div>
          )}

          <div className="mt-8">{children}</div>

          {footer && (
            <div className="mt-8 text-[15px]" style={{ color: "var(--cs-text-secondary)" }}>
              {footer}
            </div>
          )}
        </motion.div>

        {/* ── Stage ────────────────────────────────────────────── */}
        {stage && (
          <motion.div {...enter(0.08)} className={stageOnMobile ? "w-full" : "hidden w-full lg:block"}>
            {stageBare ? stage : <AuthStagePanel tall={stageShape === "tall"}>{stage}</AuthStagePanel>}
          </motion.div>
        )}
      </main>
    </div>
  );
}

/** The stage: solid forest with one still lime glow in the top corner.
    Its own look (not the FAQ's drifting mist), echoing the dark side of the
    hero Aurora. Nothing animates here, so it costs nothing. */
function AuthStagePanel({ children, tall }: { children: React.ReactNode; tall?: boolean }) {
  return (
    <div
      data-stage
      className={`relative isolate flex items-center justify-center overflow-hidden rounded-[32px] p-6 md:p-10 ${
        tall ? "mx-auto min-h-[560px] max-w-[400px] lg:min-h-[680px]" : "min-h-[460px]"
      }`}
      style={{ background: STAGE_BG }}
    >
      <div className="relative w-full max-w-sm">{children}</div>
    </div>
  );
}
