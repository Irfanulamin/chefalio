"use client";

import { useState, useEffect } from "react";
import { ListIcon, XIcon } from "@phosphor-icons/react";
import {
  ArrowRightIcon,
  SignOutIcon,
} from "@phosphor-icons/react/dist/ssr";
import { motion, useReducedMotion } from "framer-motion";
import { EASE_ARRAY } from "@/lib/motion";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useAuth } from "@/hooks/axios";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { Logo } from "./Logo";
import { ProfileDropdown } from "./ProfileDropdown";
import { NotificationBell } from "./NotificationBell";

const NAV_LINKS = [
  { label: "Recipes", href: "/recipes" },
  { label: "Cookbooks", href: "/cookbooks" },
  { label: "Chefs", href: "/chefs" },
] as const;

// Guests land on the marketing page, so they get section anchors instead of
// app routes they cannot reach yet. Names are specific on purpose — a nav
// item should say what's behind it, not sit under a vague umbrella.
const GUEST_LINKS = [
  { label: "Who it's for", href: "/#personas" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "FAQ", href: "/#faq" },
] as const;

/** Past this, the bar condenses into a floating pill. */
const CONDENSE_AT = 24;

/**
 * `intro` plays the landing page's entrance: the bar drops in just after
 * the headline starts. Off everywhere else (auth, legal pages).
 */
export const Header = ({ intro = false }: { intro?: boolean }) => {
  const reduce = useReducedMotion();
  const router = useRouter();
  const pathname = usePathname();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [condensed, setCondensed] = useState(false);
  const { user, isLoading, logout } = useAuth();

  useEffect(() => {
    // Hysteresis, so a bar sitting exactly on the threshold doesn't flicker
    // between its two states as the page settles.
    const onScroll = () => {
      const y = window.scrollY;
      setCondensed((was) => (was ? y > CONDENSE_AT - 12 : y > CONDENSE_AT));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeSheet = () => setSheetOpen(false);

  return (
    // Fixed, not sticky. Translucent chrome is supposed to float with content
    // passing underneath it — and a sticky bar also consumes a strip of flow
    // above the hero, which is what stopped `h-svh` from being one screen.
    // Fixed also means condensing can't shift the page below it.
    <motion.header
      className="fixed inset-x-0 top-0 z-50"
      initial={intro ? (reduce ? { opacity: 0 } : { opacity: 0, y: -16 }) : false}
      animate={{ opacity: 1, y: 0 }}
      transition={
        reduce ? { duration: 0.2 } : { duration: 0.8, ease: EASE_ARRAY, delay: 0.45 }
      }
    >
      <div
        className="px-3 transition-[padding] duration-300 ease-out md:px-5"
        style={{ paddingTop: condensed ? 10 : 0, paddingBottom: 0 }}
      >
        {/* The chrome itself. Translucent so content passes beneath it
            rather than stopping at an opaque strip, and it only takes on
            material weight once there is something underneath to separate
            from. */}
        <div
          className={`mx-auto flex items-center justify-between gap-4 transition-all duration-300 ease-out ${
            condensed
              ? "material max-w-5xl rounded-full px-4 py-2.5"
              : "max-w-7xl rounded-none border-transparent px-2 py-3.5"
          }`}
          style={
            condensed
              ? undefined
              : { backgroundColor: "transparent", boxShadow: "none" }
          }
        >
          <Link href="/" className="focus-ring shrink-0 rounded-md">
            <Logo height={26} />
          </Link>

          {!isLoading && (
            <nav className="hidden items-center gap-1 lg:flex">
              {(user ? NAV_LINKS : GUEST_LINKS).map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  // Ink, not the 64% grey: over the sage hero and the blurred
                  // pill, grey reads washed out. Hover goes forest.
                  className="rounded-full px-3 py-1.5 text-[15px] text-[var(--cs-text-primary)] transition-colors duration-150 hover:bg-[var(--cs-accent-muted)] hover:text-[var(--brand-forest)]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          )}

          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            {user ? (
              <>
                <NotificationBell />
                <ProfileDropdown />
              </>
            ) : (
              // One CTA, not two — this goes to sign-in, and the sign-in
              // screen itself links to sign-up for anyone who needs it. A
              // second nav button whose only job is "I don't have an
              // account yet" doesn't earn a permanent slot in the bar.
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", bounce: 0, duration: 0.26 }}
                onClick={() => router.push("/sign-in")}
                className="type-caption cursor-pointer rounded-full px-4 py-2 font-semibold"
                style={{
                  backgroundColor: "var(--primary)",
                  color: "var(--primary-foreground)",
                }}
              >
                Get started
              </motion.button>
            )}
          </div>

          {/* Mobile. The menu opens from the right, the side its trigger
              sits on, and is built from the same parts as the rest of the
              landing page: the wordmark, plain type, hairlines and the
              hero's pill buttons. No icon tiles or decorative wash. */}
          <div className="flex items-center gap-1.5 lg:hidden">
            {!isLoading && user && (
              <>
                <NotificationBell />
                <ProfileDropdown />
              </>
            )}
            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  className="focus-ring grid h-10 w-10 cursor-pointer place-items-center rounded-full transition-[background-color,transform] duration-150 hover:bg-[var(--cs-hover)] active:scale-[0.94]"
                  style={{ color: "var(--cs-text-primary)" }}
                  aria-label="Open menu"
                >
                  <ListIcon size={22} />
                </button>
              </SheetTrigger>

              <SheetContent
                side="right"
                showCloseButton={false}
                aria-describedby={undefined}
                // Glass, the same material the bar turns into on scroll:
                // the page stays visible, blurred, behind the menu.
                className="material-thick w-full gap-0 overflow-hidden rounded-none border-y-0 border-r-0 p-0 shadow-none sm:max-w-sm"
              >
                {/* One soft pool of the aurora's greens, centred in the
                    panel, under the glass. No animation. */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -z-10"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 50% in oklch, color-mix(in oklch, var(--brand-lime) 22%, transparent) 0%, color-mix(in oklch, var(--brand-sage) 28%, transparent) 35%, transparent 70%)",
                  }}
                />

                {/* Same height and padding as the bar it covers, so the
                    wordmark and the close button land where the wordmark
                    and the menu button just were. */}
                <SheetHeader className="flex-row items-center justify-between gap-4 px-5 py-3.5">
                  <SheetTitle asChild>
                    <Link
                      href="/"
                      onClick={closeSheet}
                      className="focus-ring shrink-0 rounded-md"
                    >
                      <Logo height={26} />
                    </Link>
                  </SheetTitle>
                  <SheetClose asChild>
                    <button
                      type="button"
                      className="focus-ring grid h-10 w-10 cursor-pointer place-items-center rounded-full transition-[background-color,transform] duration-150 hover:bg-[var(--cs-hover)] active:scale-[0.94]"
                      style={{ color: "var(--cs-text-primary)" }}
                      aria-label="Close menu"
                    >
                      <XIcon size={22} />
                    </button>
                  </SheetClose>
                </SheetHeader>

                {!isLoading && (
                  <nav
                    aria-label="Main"
                    className="flex flex-1 flex-col overflow-y-auto px-5 pt-6"
                  >
                    {(user ? NAV_LINKS : GUEST_LINKS).map((link) => {
                      const active =
                        !link.href.includes("#") &&
                        (pathname === link.href ||
                          pathname.startsWith(`${link.href}/`));
                      return (
                        <Link
                          key={link.label}
                          href={link.href}
                          onClick={closeSheet}
                          aria-current={active ? "page" : undefined}
                          className="focus-ring py-3 text-[22px] font-semibold transition-opacity duration-150 active:opacity-60"
                          style={{
                            color: active
                              ? "var(--cs-accent-text)"
                              : "var(--cs-text-primary)",
                            letterSpacing: "-0.02em",
                          }}
                        >
                          {link.label}
                        </Link>
                      );
                    })}
                  </nav>
                )}

                {!isLoading && (
                  <div
                    className="flex flex-col gap-3 px-5 pt-4"
                    style={{
                      paddingBottom: "calc(1.25rem + env(safe-area-inset-bottom))",
                    }}
                  >
                    {user ? (
                      <button
                        type="button"
                        onClick={() => {
                          logout();
                          router.push("/");
                          closeSheet();
                        }}
                        className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-white/80 px-7 text-[15px] font-semibold transition-[transform,background-color] duration-100 ease-out hover:bg-white active:scale-[0.97]"
                        style={{
                          color: "var(--brand-ink)",
                          border:
                            "1px solid color-mix(in oklab, var(--brand-forest) 16%, transparent)",
                        }}
                      >
                        <SignOutIcon size={16} weight="bold" />
                        Log out
                      </button>
                    ) : (
                      // Same one-CTA reasoning as the desktop bar: sign-in,
                      // which links to sign-up for anyone who needs it. Styled
                      // as the hero's primary pill.
                      <Link
                        href="/sign-in"
                        onClick={closeSheet}
                        className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-7 text-[15px] font-semibold transition-transform duration-100 ease-out active:scale-[0.97]"
                        style={{
                          backgroundColor: "var(--brand-ink)",
                          color: "var(--brand-white)",
                        }}
                      >
                        Get started
                        <ArrowRightIcon
                          size={16}
                          weight="bold"
                          className="transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                          style={{ color: "var(--brand-lime)" }}
                        />
                      </Link>
                    )}
                  </div>
                )}
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </motion.header>
  );
};
