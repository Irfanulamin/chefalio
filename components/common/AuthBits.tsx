"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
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

/* The auth screens' actions are the site's one Button (a keycap), full
   width at the large size. These wrappers only fix that shape and the
   pending wording, so every auth page reads the same. */

/** The primary action: the lime key. */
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
    <Button type={type} onClick={onClick} disabled={disabled} loading={pending} size="lg" className="w-full">
      {pending ? (pendingLabel ?? "Working…") : children}
    </Button>
  );
}

/** The primary look as a link, for "go somewhere" actions. */
export function AuthPrimaryLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Button asChild size="lg" className="w-full">
      <Link href={href}>{children}</Link>
    </Button>
  );
}

/** The secondary action: the white key. */
export function AuthSecondary({
  children,
  onClick,
  disabled,
  type = "button",
  icon: Icon,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: "submit" | "button";
  /** Optional glyph after the label, e.g. a demo role's icon. */
  icon?: React.ElementType;
}) {
  return (
    <Button type={type} onClick={onClick} disabled={disabled} variant="outline" size="lg" className="w-full">
      {children}
      {Icon && <Icon size={18} weight="duotone" aria-hidden />}
    </Button>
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
