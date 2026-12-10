import type { Metadata } from "next";
import { Header } from "../components/common/Header";
import { Hero } from "../components/Home/Hero";
import { PlatingNow } from "../components/Home/PlatingNow";
import { PickYourSide } from "../components/Home/PickYourSide";
import { ThreeSteps } from "../components/Home/ThreeSteps";
import { QuickQuestions } from "../components/Home/QuickQuestions";
import Footer from "../components/common/Footer";

export const metadata: Metadata = {
  // Absolute, so the home page doesn't get the " Â· Crumb" suffix twice.
  title: { absolute: "Crumb Â· Your feed, but make it dinner." },
  description:
    "Crumb is a marketplace for chef-tested recipes and cookbooks. Browse recipes for free, buy cookbooks from professional chefs, and publish and sell your own.",
};

/**
 * Section order follows the questions a visitor actually asks, in order:
 * what is this → is it real → is it for me → what does it do → how does it
 * work → who says so → what does it cost → why does it exist → what am I
 * still unsure about → alright, where do I start.
 *
 * Backgrounds alternate base / raised down the page (see `.surface-raised`
 * in globals.css), so neighbouring sections meet through a gradient instead
 * of a hard colour seam.
 */
export default function Home() {
  return (
    <div className="landing-root">
      <Header intro />
      <Hero />
      {/* Everything below the hero shares one soft, static glow in the brand
          greens, so the page doesn't read as a run of empty white bands.
          Plain CSS gradients: no WebGL, nothing animating, no scroll cost. */}
      <div className="relative isolate overflow-clip">
        <div aria-hidden className="landing-glow pointer-events-none absolute inset-x-0 top-0 -z-10" />
        <PickYourSide />
        <PlatingNow />
        <ThreeSteps />
        <QuickQuestions />
      </div>
      <style>{`
        .landing-glow {
          background:
            radial-gradient(60% 22% at 12% 4% in oklch, color-mix(in oklab, var(--brand-sage) 42%, transparent), transparent 70%),
            radial-gradient(45% 16% at 92% 18% in oklch, color-mix(in oklab, var(--brand-lime) 10%, transparent), transparent 70%),
            radial-gradient(70% 20% at 20% 42% in oklch, color-mix(in oklab, var(--brand-sage) 34%, transparent), transparent 70%),
            radial-gradient(55% 18% at 88% 62% in oklch, color-mix(in oklab, var(--brand-sage) 36%, transparent), transparent 70%),
            radial-gradient(50% 14% at 50% 74% in oklch, color-mix(in oklab, var(--brand-lime) 8%, transparent), transparent 70%),
            radial-gradient(65% 18% at 10% 92% in oklch, color-mix(in oklab, var(--brand-sage) 34%, transparent), transparent 70%),
            var(--brand-white);
          /* Fade in from white so the hero's white bottom flows straight in: no seam. */
          /* Eased, not linear: a straight ramp starting from zero leaves a
             visible kink right where the hero ends. */
          -webkit-mask-image: linear-gradient(to bottom, transparent 0, rgb(0 0 0 / 0.02) 140px, rgb(0 0 0 / 0.1) 260px, rgb(0 0 0 / 0.3) 400px, rgb(0 0 0 / 0.65) 560px, #000 720px);
          mask-image: linear-gradient(to bottom, transparent 0, rgb(0 0 0 / 0.02) 140px, rgb(0 0 0 / 0.1) 260px, rgb(0 0 0 / 0.3) 400px, rgb(0 0 0 / 0.65) 560px, #000 720px);
          /* Fixed height, not inset-0: if the page grows by a few px (an
             accordion opening), a full-height glow would be resized and
             re-rastered every frame of the animation. Clipped at the
             bottom of the wrapper. */
          height: 5200px;
          /* Own compositor layer: content changes above it never repaint it. */
          transform: translateZ(0);
          will-change: transform;
          contain: strict;
        }
      `}</style>
      <Footer />
    </div>
  );
}
