import Link from "next/link";
import type { ReactNode } from "react";
import { WarningIcon, MagnifyingGlassIcon } from "@phosphor-icons/react/dist/ssr";

/**
 * The shared shell for full-page terminal states: the 404 and the runtime
 * error boundary. A bare icon says what kind of trouble it is (red for a
 * real error, forest for a missing page), then one headline, one line, and
 * two text-only pill buttons.
 *
 * Deliberately not the marketing `Header`: that one is fixed and transparent
 * until the page scrolls, which a short centred screen never does. This is a
 * plain static bar instead.
 */

const TONES = {
  danger: {
    Icon: WarningIcon,
    glow: "color-mix(in oklab, var(--brand-red) 10%, transparent)",
    fg: "var(--brand-red)",
  },
  missing: {
    Icon: MagnifyingGlassIcon,
    glow: "color-mix(in srgb, var(--brand-sage) 55%, transparent)",
    fg: "var(--brand-forest)",
  },
} as const;

export function StatusPage({
  tone,
  title,
  description,
  actions,
  footnote,
}: {
  tone: keyof typeof TONES;
  title: string;
  description: string;
  actions: ReactNode;
  /** Quiet line under the actions. Only for real, per-error data. */
  footnote?: string;
}) {
  const t = TONES[tone];
  return (
    <div
      className="flex min-h-svh flex-col"
      style={{ background: `radial-gradient(60% 45% at 50% 0%, ${t.glow}, transparent 70%), var(--brand-white)` }}
    >
      <header className="flex shrink-0 items-center px-5 py-5 md:px-8">
        <Link
          href="/"
          className="select-none text-xl font-semibold"
          style={{ color: "var(--cs-text-primary)", letterSpacing: "-0.03em" }}
        >
          Chefalio
        </Link>
      </header>

      <main className="flex flex-1 items-center justify-center px-5 pb-24">
        <div className="flex w-full max-w-xl flex-col items-center text-center">
          <t.Icon aria-hidden size={44} weight="fill" style={{ color: t.fg }} />
          <h1
            className="mt-6 font-semibold"
            style={{
              color: "var(--cs-text-primary)",
              fontSize: "clamp(2.5rem, 6vw, 4rem)",
              lineHeight: 1.02,
              letterSpacing: "-0.045em",
            }}
          >
            {title}
          </h1>
          <p className="mt-4 max-w-md text-lg" style={{ color: "var(--cs-text-secondary)" }}>
            {description}
          </p>

          <div className="mt-9 flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:justify-center">
            {actions}
          </div>

          {footnote && (
            <p className="mt-8 font-mono text-[12px]" style={{ color: "var(--cs-text-tertiary)" }}>
              {footnote}
            </p>
          )}
        </div>
      </main>
    </div>
  );
}

/* Buttons: text only, 44px tall, press-to-shrink feedback. Forest fill for
   the one promoted action, a white outlined pill for the other. */
const base =
  "inline-flex h-11 cursor-pointer items-center justify-center rounded-full px-5 text-[14px] font-medium transition-[transform,opacity,background-color] duration-150 ease-out active:scale-[0.97] motion-reduce:active:scale-100";
const primary = { background: "var(--brand-forest)", color: "var(--brand-white)" };
const secondary = {
  background: "var(--brand-white)",
  color: "var(--cs-text-primary)",
  border: "1px solid var(--cs-border-default)",
};

/** Filled pill, the one promoted action. */
export function StatusPrimaryAction(props: React.ComponentProps<typeof Link>) {
  return <Link {...props} className={`${base} hover:opacity-90`} style={primary} />;
}

/** Outlined pill, same shape, no fill. */
export function StatusSecondaryAction(props: React.ComponentProps<typeof Link>) {
  return <Link {...props} className={`${base} hover:bg-(--cs-hover)`} style={secondary} />;
}

/** Same two looks as a real `<button>`, for actions that aren't a URL
 *  (`router.back()`, a `reset()` retry). */
export function StatusButtonAction({
  variant = "secondary",
  ...props
}: React.ComponentProps<"button"> & { variant?: "primary" | "secondary" }) {
  return (
    <button
      type="button"
      {...props}
      className={`${base} ${variant === "primary" ? "hover:opacity-90" : "hover:bg-(--cs-hover)"}`}
      style={variant === "primary" ? primary : secondary}
    />
  );
}

export function useHomeHref(profile: { role?: string } | undefined) {
  switch (profile?.role) {
    case "chef":
      return "/chef/dashboard";
    case "admin":
      return "/admin/dashboard";
    case "user":
      return "/recipes";
    default:
      return "/";
  }
}
