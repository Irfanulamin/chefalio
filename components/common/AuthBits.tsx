"use client";

import Link from "next/link";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  InfoIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react/dist/ssr";

/**
 * The pieces every auth screen repeats, drawn in the landing page's
 * vocabulary: the hero's pill buttons, forest links, soft rounded notices.
 * Press feedback is a CSS :active scale, so it shows on pointer-down.
 */

/** Feedback comes in kinds: say which one this is, and look like it. */
export type NoticeTone = "info" | "success" | "warning" | "error";

const TONES: Record<
  NoticeTone,
  { icon: React.ElementType; bg: string; border: string; text: string; mark?: string }
> = {
  // The icon is forest (a brand mark), not the grey of the text beside it.
  info: {
    icon: InfoIcon,
    bg: "var(--brand-mist)",
    border: "var(--cs-border-subtle)",
    text: "var(--cs-text-secondary)",
    mark: "var(--brand-forest)",
  },
  success: {
    icon: CheckCircleIcon,
    bg: "var(--brand-mist)",
    border: "color-mix(in oklch, var(--brand-lime) 45%, transparent)",
    text: "var(--brand-forest)",
  },
  warning: { icon: WarningCircleIcon, bg: "var(--cs-warning-bg)", border: "var(--cs-warning-edge)", text: "var(--cs-warning-fg)" },
  error: { icon: WarningCircleIcon, bg: "var(--cs-danger-bg)", border: "var(--cs-danger-edge)", text: "var(--cs-danger-fg)" },
};

export function AuthNotice({ tone = "info", children }: { tone?: NoticeTone; children: React.ReactNode }) {
  const t = TONES[tone];
  const Icon = t.icon;
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className="flex items-start gap-2.5 rounded-2xl px-4 py-3"
      style={{ backgroundColor: t.bg, border: `1px solid ${t.border}` }}
    >
      {/* 14px text at leading-relaxed is a 22.75px line: 3.5px down centres a 16px icon on line one. */}
      <Icon size={16} weight="fill" className="mt-[3.5px] shrink-0" style={{ color: t.mark ?? t.text }} />
      <div className="min-w-0 flex-1 text-[14px] leading-relaxed" style={{ color: t.text }}>
        {children}
      </div>
    </div>
  );
}

/** A labelled rule between the form and its Google alternative. */
export function AuthDivider({ label }: { label: string }) {
  return (
    <div className="my-6 flex items-center gap-3" aria-hidden>
      <span className="h-px flex-1" style={{ backgroundColor: "var(--cs-border-subtle)" }} />
      <span className="text-[13px]" style={{ color: "var(--cs-text-tertiary)" }}>
        {label}
      </span>
      <span className="h-px flex-1" style={{ backgroundColor: "var(--cs-border-subtle)" }} />
    </div>
  );
}

/* Same pills as the hero: semibold 15px, a firm 0.97 press, ink primary
   with a lime arrow that nudges on hover, white secondary with a faint
   forest hairline. */
const PILL =
  "group inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full px-7 text-[15px] font-semibold transition-[transform,background-color,opacity] duration-100 ease-out active:scale-[0.97] disabled:pointer-events-none disabled:opacity-55 motion-reduce:active:scale-100";
const PRIMARY = { backgroundColor: "var(--brand-ink)", color: "var(--brand-white)" };
const SECONDARY = {
  color: "var(--brand-ink)",
  border: "1px solid color-mix(in oklab, var(--brand-forest) 16%, transparent)",
};

function Spinner() {
  return <span aria-hidden className="size-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />;
}

function Arrow() {
  return (
    <ArrowRightIcon
      size={16}
      weight="bold"
      aria-hidden
      className="transition-transform duration-200 ease-out group-hover:translate-x-0.5"
      style={{ color: "var(--brand-lime)" }}
    />
  );
}

/** The primary action: the hero's ink pill with the lime arrow. */
export function AuthSubmit({
  children,
  pending,
  pendingLabel,
  disabled,
  type = "submit",
  onClick,
}: {
  children: React.ReactNode;
  pending?: boolean;
  pendingLabel?: string;
  disabled?: boolean;
  type?: "submit" | "button";
  onClick?: () => void;
}) {
  return (
    <button type={type} onClick={onClick} disabled={disabled || pending} className={PILL} style={PRIMARY}>
      {pending ? (
        <>
          <Spinner />
          {pendingLabel ?? "Working…"}
        </>
      ) : (
        <>
          {children}
          <Arrow />
        </>
      )}
    </button>
  );
}

/** The primary look as a link, for "go somewhere" actions. */
export function AuthPrimaryLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={PILL} style={PRIMARY}>
      {children}
      <Arrow />
    </Link>
  );
}

/** The secondary action: the hero's white pill. */
export function AuthSecondary({
  children,
  onClick,
  disabled,
  type = "button",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: "submit" | "button";
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${PILL} bg-white/80 hover:bg-white`}
      style={SECONDARY}
    >
      {children}
    </button>
  );
}

/** Inline link: forest, underline draws in on hover. */
export function AuthLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="font-medium underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-200 hover:decoration-current"
      style={{ color: "var(--brand-forest)" }}
    >
      {children}
    </Link>
  );
}
