import Image from "next/image";
import { cld, DISHES } from "./imagery";
import { CONTAINER, H2 } from "./section";
import { MaskedWords, Reveal } from "./reveal";

/**
 * Food reel after the hero, Apple-store style:
 * - one row of big photographs, full bleed, every frame the same tall card,
 *   riding a gentle wave; no gradient, no caption printed on the photo
 *   (taste skill), no edge fades;
 * - hover zooms the photo and lifts a small pill with the dish and its chef;
 * - it drifts slowly as a plain marquee, no controls (user's call);
 *   reduced motion holds it still.
 *
 * Pure CSS transform animation: no WebGL, nothing touches the scroll wheel.
 */

// Every frame is the same tall card (3:4).
const FRAME = "h-[380px] w-[285px] md:h-[440px] md:w-[330px]";

/* The cards ride a gentle wave (echoing the corner waves above): each one
   sits a fixed distance up or down on a sine. Two full waves per set of
   dishes, so the pattern repeats exactly at the loop seam. The offsets are
   static; only the track moves, so this costs nothing per frame. */
const waveY = (i: number) => Math.round(Math.sin((i / DISHES.length) * Math.PI * 4) * 100) / 100;

export function PlatingNow() {
  const loop = [...DISHES, ...DISHES];

  return (
    <section
      aria-labelledby="reel-title"
      className="relative w-full overflow-hidden pb-18 pt-20 md:pb-30 md:pt-32"
    >
      <div className={CONTAINER}>
        <div>
          <MaskedWords id="reel-title" text="What chefs are plating rn." className="font-semibold" style={H2} />
          <Reveal delay={0.3}>
            <p className="mt-3 max-w-[44ch] text-base md:text-lg" style={{ color: "var(--cs-text-secondary)" }}>
              Every dish here has a full recipe behind it. Free to read, no essay
              before the ingredients.
            </p>
          </Reveal>
        </div>

      </div>

      {/* HEAD_GAP minus the wave room the track carries (py-8/md:py-10 less the
          ±24/±34px swing), so the highest card sits HEAD_GAP below the text.
          Bottom padding is trimmed by the same amount. */}
      <Reveal delay={0.4} className="mt-12 md:mt-18">
        <ul className="reel-track flex w-max items-center py-8 md:py-10">
          {loop.map((d, i) => {
            const clone = i >= DISHES.length;
            return (
              <li
                key={`${d.id}-${i}`}
                aria-hidden={clone || undefined}
                className={`reel-card group relative mr-4 shrink-0 overflow-hidden rounded-[28px] md:mr-5 ${FRAME}`}
                style={{ backgroundColor: "var(--brand-mist)", ["--wy" as string]: waveY(i % DISHES.length) }}
              >
                <Image
                  src={cld(d.id, { w: 990, h: 1320 })}
                  alt={clone ? "" : `${d.name} by ${d.chef}`}
                  fill
                  sizes="(min-width: 768px) 495px, 430px"
                  className="reel-img object-cover"
                />
                <span
                  className="reel-label pointer-events-none absolute bottom-4 left-4 rounded-full px-3.5 py-1.5 text-[13px] font-semibold"
                  style={{
                    backgroundColor: "var(--brand-white)",
                    color: "var(--brand-ink)",
                    boxShadow: "0 6px 20px -8px color-mix(in oklab, var(--brand-ink) 45%, transparent)",
                  }}
                >
                  {d.name}
                  <span className="ml-1.5 font-normal" style={{ color: "var(--cs-text-tertiary)" }}>
                    by {d.chef}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      </Reveal>

      <style>{`
        /* The track is the only promoted layer: it moves as one GPU texture,
           so nothing inside re-rasters at sub-pixel offsets (the shimmer).
           Spacing is margin, not gap, so the two halves are exactly equal
           and -50% lands on the seam with no jump. */
        @keyframes reel { from { transform: translate3d(0, 0, 0) } to { transform: translate3d(-50%, 0, 0) } }
        .reel-track { animation: reel 53s linear infinite; will-change: transform; backface-visibility: hidden; }
        /* Clip the rounded corners on the compositor so they don't flicker while moving. */
        .reel-card { isolation: isolate; transform: translate3d(0, calc(var(--wy) * 24px), 0); }
        @media (min-width: 768px) { .reel-card { transform: translate3d(0, calc(var(--wy) * 34px), 0); } }

        /* Hover zoom: slow ease-out-expo in, same curve out. */
        .reel-img { transform: scale(1); transition: transform 900ms cubic-bezier(0.16, 1, 0.3, 1); }
        .group:hover .reel-img { transform: scale(1.06); }

        /* Name pill. Out: quick and quiet (180ms, accelerate away).
           In: a short delay so passing the cursor over doesn't flash it,
           then rises and settles with a soft overshoot. */
        .reel-label {
          opacity: 0;
          transform: translate3d(0, 12px, 0) scale(0.94);
          transform-origin: bottom left;
          transition: opacity 180ms cubic-bezier(0.4, 0, 1, 1), transform 180ms cubic-bezier(0.4, 0, 1, 1);
        }
        .group:hover .reel-label {
          opacity: 1;
          transform: translate3d(0, 0, 0) scale(1);
          transition: opacity 260ms cubic-bezier(0.16, 1, 0.3, 1) 80ms, transform 520ms cubic-bezier(0.34, 1.4, 0.64, 1) 80ms;
        }

        @media (prefers-reduced-motion: reduce) {
          .reel-track { animation-play-state: paused; }
          .reel-img, .group:hover .reel-img { transition: none; transform: none; }
          .reel-label, .group:hover .reel-label { transform: none; transition: opacity 150ms linear; }
        }
      `}</style>
    </section>
  );
}

export default PlatingNow;
