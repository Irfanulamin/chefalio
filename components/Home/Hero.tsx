"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import Aurora from "@/components/Aurora";
import { SPRING } from "./motion";
import { MaskedWords } from "./reveal";

/**
 * Apple-style hero: one claim (left-aligned below lg, centred above), one line under it, two pill actions,
 * on one screen.
 *
 * Background: React Bits Aurora in light mode, palette greens only, kept to
 * slow (Apple: no fast-moving full-screen grounds).
 */

/* The entrance, once per load. The aurora fades up first, then the
   headline rises word by word out of a mask, then the line under it and
   the actions follow. The header and the reel join in on the same clock
   (Header's `intro`, PlatingNow's CSS). Opacity and transform only: no
   filter blur, it is costly here. */
const HEADLINE = "Your feed, but make it dinner.";
const WORD_START = 0.25;
const WORD_STAGGER = 0.07;
const AFTER_HEADLINE =
  WORD_START + HEADLINE.split(" ").length * WORD_STAGGER + 0.2;

const enter = (reduce: boolean | null, delay: number) => ({
  initial: reduce ? { opacity: 0 } : { opacity: 0, y: 16 },
  animate: reduce ? { opacity: 1 } : { opacity: 1, y: 0 },
  transition: reduce ? { duration: 0.2 } : { ...SPRING.soft, delay },
});

export const Hero = () => {
  const reduce = useReducedMotion();

  return (
    <section
      id="hero"
      // At least one full screen, content centred in it, so the next
      // section never peeks in under the entrance. Top padding clears the
      // fixed header.
      className="relative isolate flex min-h-svh flex-col justify-center overflow-x-clip pb-16 pt-28 md:pb-20 md:pt-32"
      style={{ backgroundColor: "var(--brand-white)" }}
    >
      {/* Aurora behind the whole hero, fading into white at the bottom. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full"
      >
        <Aurora
          colorStops={["#dcebb4", "#a7d129", "#1b3a24"]}
          lightMode
          amplitude={1.1}
          blend={0.5}
          speed={0.5}
          height={0.55}
          layers={1}
          // Soft gradient: rendering at half resolution looks identical and
          // costs a quarter of the pixels.
          dpr={0.5}
          mouseInteraction={false}
          glow={0.7}
          opacity={1}
          brightness={1.2}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-1/3"
          style={{
            background:
              "linear-gradient(to bottom in oklch, transparent, var(--brand-white))",
          }}
        />
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
        {/* Below lg the block hugs the left edge: a centred stack on a narrow
            screen loses its reading line and flattens the hierarchy. From lg
            up it centres, Apple-style. */}
        <div className="flex max-w-4xl flex-col items-start text-left lg:mx-auto lg:items-center lg:text-center">
          <MaskedWords
            as="h1"
            text={HEADLINE}
            trigger="mount"
            delay={WORD_START}
            stagger={WORD_STAGGER}
            className="font-semibold [text-wrap:pretty] lg:[text-wrap:balance]"
            style={{
              color: "var(--cs-text-primary)",
              fontSize: "clamp(3rem, 9vw, 5.5rem)",
              lineHeight: 1.0,
              letterSpacing: "-0.045em",
            }}
          />

          <motion.p
            {...enter(reduce, AFTER_HEADLINE)}
            className="mt-6 max-w-[46ch] text-lg leading-relaxed md:text-xl"
            style={{
              color: "var(--cs-text-secondary)",
              letterSpacing: "-0.01em",
            }}
          >
            Follow chefs the way you follow creators. Their recipes are free,
            their cookbooks ship to your door, and 80% of every sale goes
            straight to them.
          </motion.p>

          <motion.div
            {...enter(reduce, AFTER_HEADLINE + 0.12)}
            className="mt-9 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center lg:justify-center"
          >
            <Link
              href="/sign-up"
              className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-7 text-[15px] font-semibold transition-transform duration-100 ease-out active:scale-[0.97] sm:w-auto"
              style={{
                backgroundColor: "var(--brand-ink)",
                color: "var(--brand-white)",
              }}
            >
              Start cooking free
              <ArrowRightIcon
                size={16}
                weight="bold"
                className="transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                style={{ color: "var(--brand-lime)" }}
              />
            </Link>
            <Link
              href="/apply-chef"
              className="inline-flex h-12 w-full items-center justify-center rounded-full px-7 text-[15px] font-semibold bg-white/80 transition-[transform,background-color] duration-100 ease-out hover:bg-white active:scale-[0.97] sm:w-auto"
              style={{
                color: "var(--brand-ink)",
                border:
                  "1px solid color-mix(in oklab, var(--brand-forest) 16%, transparent)",
              }}
            >
              Sell your cookbook
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
