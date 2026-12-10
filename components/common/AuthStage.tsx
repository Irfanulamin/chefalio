"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRightIcon, CheckIcon } from "@phosphor-icons/react/dist/ssr";

/**
 * The interactive piece on the right of each auth screen. Each one reacts
 * to what the user is doing on the left, so the page answers back instead
 * of sitting there: demo roles you can click, a profile card that fills in
 * as you type, and the verification email on its way.
 */

const SPRING = { type: "spring" as const, bounce: 0.25, duration: 0.5 };
const CARD = "rounded-3xl p-5";
const CARD_FACE = "linear-gradient(145deg, var(--brand-white) 0%, var(--brand-mist) 60%, var(--brand-sage) 140%)";
const CARD_SHADOW = "0 30px 60px -28px rgb(0 0 0 / 0.55)";
const CARD_STYLE = {
  background: "var(--brand-white)",
  border: "1px solid var(--cs-border-subtle)",
  boxShadow: "0 24px 48px -24px rgb(0 0 0 / 0.45)",
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 text-[14px]" style={{ color: "var(--brand-sage)" }}>
      {children}
    </p>
  );
}

/* ── Sign in: demo roles ─────────────────────────────────────────── */

/* ── Flip card (after KokonutUI's card-flip) ─────────────────────── */

/** The forest stage surface, shared by the layout panel and the flip faces. */
export const STAGE_BG =
  "radial-gradient(70% 55% at 100% 0%, color-mix(in srgb, var(--brand-lime) 38%, transparent), transparent 70%), radial-gradient(60% 50% at 0% 100%, color-mix(in srgb, var(--brand-ink) 35%, transparent), transparent 70%), var(--brand-forest)";

/** Two faces, one turns over. Hover (on devices that hover) or keyboard
    focus inside flips it; on touch, tapping the front flips it and the
    back has its own way back. The hidden face takes no clicks. Reduced
    motion: a crossfade instead of the turn. */
export function FlipCard({
  front,
  back,
  className = "",
  id,
}: {
  front: React.ReactNode;
  back: (close: () => void) => React.ReactNode;
  className?: string;
  id?: string;
}) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div id={id} data-stage className={`flip ${className}`} data-flipped={flipped || undefined}>
      <div className="flip-inner">
        <div className="flip-face flip-front" onClick={() => setFlipped(true)}>
          {front}
        </div>
        <div className="flip-face flip-back">{back(() => setFlipped(false))}</div>
      </div>
      <style>{`
        .flip { perspective: 1400px; }
        .flip-inner {
          position: relative; height: 100%;
          transform-style: preserve-3d;
          transition: transform 800ms cubic-bezier(0.32, 0.72, 0, 1);
        }
        .flip-face { backface-visibility: hidden; -webkit-backface-visibility: hidden; height: 100%; }
        .flip-back { position: absolute; inset: 0; transform: rotateY(180deg); pointer-events: none; }
        .flip[data-flipped] .flip-inner, .flip:focus-within .flip-inner { transform: rotateY(180deg); }
        .flip[data-flipped] .flip-back, .flip:focus-within .flip-back { pointer-events: auto; }
        .flip[data-flipped] .flip-front, .flip:focus-within .flip-front { pointer-events: none; }
        @media (hover: hover) {
          .flip:hover .flip-inner { transform: rotateY(180deg); }
          .flip:hover .flip-back { pointer-events: auto; }
          .flip:hover .flip-front { pointer-events: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .flip-inner, .flip:hover .flip-inner, .flip[data-flipped] .flip-inner, .flip:focus-within .flip-inner { transform: none; transition: none; }
          .flip-back { transform: none; opacity: 0; transition: opacity 200ms; }
          .flip-front { transition: opacity 200ms; }
          .flip[data-flipped] .flip-back, .flip:focus-within .flip-back { opacity: 1; }
          .flip[data-flipped] .flip-front, .flip:focus-within .flip-front { opacity: 0; }
          @media (hover: hover) { .flip:hover .flip-back { opacity: 1; } .flip:hover .flip-front { opacity: 0; } }
        }
      `}</style>
    </div>
  );
}

/* ── Sign in: demo roles ─────────────────────────────────────────── */

export const DEMO_ROLES = [
  { role: "User", label: "Home cook" },
  { role: "Chef", label: "Chef" },
  { role: "Admin", label: "Admin" },
] as const;

/** The demo shortcut. Says plainly what it is, then three pill buttons:
    white, full width, lime fill on hover, an arrow that slides. */
export function DemoRoles({
  onPick,
  pending,
}: {
  onPick: (role: (typeof DEMO_ROLES)[number]["role"]) => void;
  pending: string | null;
}) {
  return (
    <div id="demo" className="scroll-mt-28">
      <p
        className="font-semibold"
        style={{ color: "var(--brand-white)", fontSize: "clamp(2rem, 3.5vw, 2.5rem)", letterSpacing: "-0.04em", lineHeight: 1.05 }}
      >
        Skip the form.
      </p>
      <p className="mt-3 text-[16px] leading-relaxed" style={{ color: "var(--brand-sage)" }}>
        Try Chefalio with a demo account. One tap, no password.
      </p>

      <div className="mt-10 space-y-3">
        {DEMO_ROLES.map(({ role, label }) => {
          const busy = pending === role;
          return (
            <button
              key={role}
              type="button"
              onClick={() => onPick(role)}
              disabled={pending !== null}
              className="demo-pill group flex h-14 w-full cursor-pointer items-center justify-between rounded-full pl-6 pr-2 text-[16px] font-semibold transition-[transform,background-color,opacity] duration-150 ease-out active:scale-[0.97] disabled:cursor-default motion-reduce:active:scale-100"
              style={{ color: "var(--brand-ink)", opacity: pending && !busy ? 0.45 : 1 }}
            >
              <span>{busy ? "Signing you in…" : `Continue as ${label}`}</span>
              <span
                aria-hidden
                className="flex size-10 items-center justify-center rounded-full"
                style={{ background: "var(--brand-forest)", color: "var(--brand-lime)" }}
              >
                {busy ? (
                  <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                ) : (
                  <ArrowRightIcon size={18} weight="bold" className="transition-transform duration-300 group-hover:translate-x-0.5" />
                )}
              </span>
            </button>
          );
        })}
      </div>

      <p className="mt-8 text-[14px]" style={{ color: "color-mix(in srgb, var(--brand-sage) 75%, transparent)" }}>
        Demo accounts are read-only, so click around freely.
      </p>

      <style>{`
        .demo-pill { background: var(--brand-white); }
        .demo-pill:hover:not(:disabled), .demo-pill:focus-visible { background: var(--brand-lime); outline: none; }
      `}</style>
    </div>
  );
}

/* ── Sign up: a member card that fills in as you type ──────────── */

/** One line on the card. Empty: a dim placeholder. Filled: the value
    crossfades in (keyed on empty/filled, so typing itself doesn't
    re-animate every keystroke). */
function CardLine({
  value,
  placeholder,
  className,
  style,
}: {
  value: string;
  placeholder: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const reduce = useReducedMotion();
  const filled = value.length > 0;
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.p
        key={filled ? "v" : "p"}
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6, filter: "blur(4px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6, filter: "blur(4px)" }}
        transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
        className={`truncate ${className ?? ""}`}
        style={{ ...style, color: filled ? style?.color : "var(--cs-text-tertiary)" }}
      >
        {filled ? value : placeholder}
      </motion.p>
    </AnimatePresence>
  );
}

/** A member ID card: monogram, name, @handle, email, join date. A line
    along the bottom fills as the form gets done. */
export function ProfilePreview({
  name,
  username,
  email,
  passwordLength = 0,
}: {
  name: string;
  username: string;
  email: string;
  passwordLength?: number;
}) {
  const typed = name.trim();
  const handle = username.trim().replace(/\s+/g, "").toLowerCase();
  const mail = email.trim();
  const initial = typed.charAt(0).toUpperCase();
  const done = [typed, handle.length >= 3 ? handle : "", mail.includes("@") ? mail : "", passwordLength >= 6 ? "x" : ""].filter(Boolean).length;
  const joined = new Date().toLocaleDateString("en-GB", { month: "short", year: "numeric" });

  return (
    <div>
      <p className="mb-4 text-[14px]" style={{ color: "var(--brand-sage)" }}>
        Your member card
        <span className="hidden [@media(hover:hover)]:inline"> · hover to flip</span>
        <span className="[@media(hover:hover)]:hidden"> · tap to flip</span>
      </p>

      <FlipCard
        className="aspect-[1.586/1] w-full"
        front={
          <div
            className="relative h-full cursor-pointer overflow-hidden rounded-[24px] p-6"
            style={{ background: CARD_FACE, boxShadow: CARD_SHADOW }}
          >
        {/* top row */}
        <div className="flex items-start justify-between">
          <span className="text-[13px] font-semibold" style={{ color: "var(--brand-forest)", letterSpacing: "-0.01em" }}>
            Chefalio
          </span>
          <span className="text-[11px] font-medium uppercase" style={{ color: "var(--cs-text-tertiary)", letterSpacing: "0.12em" }}>
            Member
          </span>
        </div>

        {/* identity */}
        <div className="mt-5 flex items-center gap-4">
          <span
            className="flex size-12 shrink-0 items-center justify-center rounded-2xl text-lg font-semibold transition-colors duration-300"
            style={{
              // Ink, not forest: forest is the panel behind the card. Matches the stripe on the back.
              background: initial ? "var(--brand-ink)" : "color-mix(in srgb, var(--brand-ink) 8%, transparent)",
              color: "var(--brand-white)",
            }}
          >
            {initial}
          </span>
          <div className="min-w-0 flex-1">
            <CardLine
              value={typed}
              placeholder="Your name"
              className="text-xl font-semibold"
              style={{ color: "var(--cs-text-primary)", letterSpacing: "-0.02em" }}
            />
            <CardLine
              value={handle ? `@${handle}` : ""}
              placeholder="@username"
              className="text-[14px]"
              style={{ color: "var(--brand-forest)" }}
            />
          </div>
        </div>

        {/* details */}
        <div className="absolute inset-x-6 bottom-6">
          <div className="flex items-end justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[10px] font-medium uppercase" style={{ color: "var(--cs-text-tertiary)", letterSpacing: "0.12em" }}>
                Email
              </p>
              <CardLine value={mail} placeholder="you@example.com" className="text-[13px]" style={{ color: "var(--cs-text-primary)" }} />
            </div>
            <div className="shrink-0 text-right">
              <p className="text-[10px] font-medium uppercase" style={{ color: "var(--cs-text-tertiary)", letterSpacing: "0.12em" }}>
                Since
              </p>
              <p className="text-[13px]" style={{ color: "var(--cs-text-primary)" }}>
                {joined}
              </p>
            </div>
          </div>
          <div className="mt-4 h-1 overflow-hidden rounded-full" style={{ background: "color-mix(in srgb, var(--brand-forest) 10%, transparent)" }}>
            <span
              className="block h-full origin-left rounded-full transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
              style={{ background: "var(--brand-forest)", transform: `scaleX(${done / 4})` }}
            />
          </div>
        </div>
      </div>
        }
        back={(close) => (
          <div
            onClick={close}
            className="relative flex h-full flex-col overflow-hidden rounded-[24px]"
            style={{ background: CARD_FACE, boxShadow: CARD_SHADOW }}
          >
            {/* the stripe */}
            <div className="mt-6 h-11" style={{ background: "var(--brand-ink)" }} />
            <div className="flex flex-1 flex-col justify-between p-6 pt-5">
              <div className="flex items-center gap-3">
                <span
                  className="h-9 flex-1 truncate rounded-lg px-3 font-caveat text-[22px] leading-9"
                  style={{ background: "var(--brand-white)", color: "var(--brand-forest)", border: "1px solid var(--cs-border-subtle)" }}
                >
                  {typed || "Your signature"}
                </span>
                <span className="text-[12px] tabular-nums" style={{ color: "var(--cs-text-tertiary)" }}>
                  {joined}
                </span>
              </div>
              <ul className="space-y-1 text-[13px]" style={{ color: "var(--cs-text-secondary)" }}>
                <li>Browse and save recipes, free.</li>
                <li>Pay only for cookbooks you keep.</li>
              </ul>
            </div>
          </div>
        )}
      />

      <p className="mt-5 text-[14px] tabular-nums" style={{ color: "color-mix(in srgb, var(--brand-sage) 75%, transparent)" }}>
        {done === 4 ? "All set. Hit Create account." : `${done} of 4 done`}
      </p>
    </div>
  );
}

/* ── Forgot password / sign-up: the email you're about to get ───── */

export function MailPreview({
  email,
  sent = false,
  subject = "Reset your password",
  body = "Tap the button to choose a new one. The link works once and expires soon.",
  cta = "Set a new password",
}: {
  email: string;
  sent?: boolean;
  subject?: string;
  body?: string;
  cta?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <div className="relative min-h-[300px]">
      <AnimatePresence mode="wait" initial={false}>
        {!sent ? (
          <motion.div
            key="mail"
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -60, rotate: -4, scale: 0.9 }}
            transition={SPRING}
          >
            <Eyebrow>Here&apos;s what lands in your inbox</Eyebrow>
            <div className={CARD} style={CARD_STYLE}>
              <div className="space-y-1.5 text-[13px]" style={{ color: "var(--cs-text-secondary)" }}>
                <p className="flex gap-2">
                  <span className="w-10 shrink-0" style={{ color: "var(--cs-text-tertiary)" }}>From</span>
                  Chefalio
                </p>
                <p className="flex gap-2">
                  <span className="w-10 shrink-0" style={{ color: "var(--cs-text-tertiary)" }}>To</span>
                  <span className="truncate" style={{ color: email.trim() ? "var(--cs-text-primary)" : undefined }}>
                    {email.trim() || "you@example.com"}
                  </span>
                </p>
              </div>
              <div className="my-4 h-px" style={{ background: "var(--cs-border-subtle)" }} />
              <p className="text-[17px] font-semibold" style={{ color: "var(--cs-text-primary)" }}>
                {subject}
              </p>
              <p className="mt-1.5 text-[14px]" style={{ color: "var(--cs-text-secondary)" }}>
                {body}
              </p>
              <span
                className="mt-4 inline-flex h-10 items-center rounded-full px-5 text-[14px] font-medium"
                style={{ background: "var(--brand-forest)", color: "var(--brand-white)" }}
              >
                {cta}
              </span>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="sent"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={SPRING}
            className="flex min-h-[300px] flex-col items-center justify-center text-center"
          >
            <span
              className="flex size-16 items-center justify-center rounded-full"
              style={{ background: "var(--brand-lime)", color: "var(--brand-forest)" }}
            >
              <CheckIcon size={28} weight="bold" />
            </span>
            <p className="mt-5 text-2xl font-semibold" style={{ color: "var(--brand-white)", letterSpacing: "-0.03em" }}>
              Sent.
            </p>
            <p className="mt-1.5 max-w-[26ch] text-[15px]" style={{ color: "var(--brand-sage)" }}>
              Not there in a minute? Check spam.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
