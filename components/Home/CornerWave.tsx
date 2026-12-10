/**
 * Aurora-style wave rising out of a card's bottom-right corner. Used on the
 * "Pick your side" cards and the FAQ demo card. The parent must be
 * `relative isolate overflow-hidden` with a radius; its content needs
 * `relative` to sit above the wave.
 *
 * Three nested layers, all transform-only: .wave-rise slides the whole thing
 * up from the bottom-right as the card scrolls into view; .wave-band tilts a
 * 1000px strip so its edge runs diagonally across the corner; the two
 * .wave-strip layers drift sideways forever, sage behind forest, at
 * different speeds, so the edge keeps rolling.
 */

/* One seamless wave strip: 2000px wide, a deep, smooth crest every 500px, filled
   below. Sliding it left by exactly 1000px (two full periods) loops with
   no visible jump. */
const WAVE_PATH = (() => {
  let d = "M0 40 Q125 0 250 40";
  for (let x = 500; x <= 2000; x += 250) d += ` T${x} 40`;
  return `${d} L2000 500 L0 500 Z`;
})();

/* Aurora look without a WebGL context per card: each strip is filled with
   the hero Aurora's colour stops (sage, lime, forest) and blurred inside the
   SVG. The blur is painted once into the layer; the drift only moves it, so
   there is no per-frame repaint. */
function Wave({ id, stops, blur, className }: { id: string; stops: [string, string]; blur: number; className: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 2000 500"
      width="2000"
      height="500"
      overflow="visible"
      className={`absolute left-0 top-0 ${className}`}
    >
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.04" stopColor={stops[0]} />
          <stop offset="0.3" stopColor={stops[1]} />
        </linearGradient>
        <filter id={`${id}-f`} filterUnits="userSpaceOnUse" x="-100" y="-100" width="2200" height="700">
          <feGaussianBlur stdDeviation={blur} />
        </filter>
      </defs>
      <path d={WAVE_PATH} fill={`url(#${id}-g)`} filter={`url(#${id}-f)`} />
    </svg>
  );
}

export function CornerWave({ seed = 0 }: { seed?: number }) {
  return (
    <div aria-hidden className="wave-rise pointer-events-none absolute inset-0">
      <div className="wave-band absolute h-[500px] w-[1000px]" style={{ ["--d" as string]: `${-seed * 3.1}s` }}>
        <Wave id={`w${seed}b`} stops={["#dcebb4", "#a7d129"]} blur={14} className="wave-strip wave-back" />
        <Wave id={`w${seed}f`} stops={["#a7d129", "#1b3a24"]} blur={6} className="wave-strip wave-front" />
      </div>
      <style>{`
        .wave-band {
          /* Centre sits just past the card's bottom-right corner; anchored in
             px from that corner so wider cards don't stretch the shape. */
          right: -573px;
          bottom: -351px;
          transform: rotate(-40deg);
        }
        .wave-strip { will-change: transform; backface-visibility: hidden; }
        .wave-front { animation: wave-drift 12s linear infinite; animation-delay: var(--d); }
        .wave-back {
          top: -46px;
          animation: wave-drift-back 19s linear infinite;
          animation-delay: calc(var(--d) * 1.7);
        }
        @keyframes wave-drift { from { transform: translate3d(0,0,0); } to { transform: translate3d(-1000px,0,0); } }
        @keyframes wave-drift-back { from { transform: translate3d(-1000px,0,0); } to { transform: translate3d(0,0,0); } }

        /* Rise in from the bottom-right, tied to scroll where supported. */
        @supports (animation-timeline: view()) {
          .wave-rise {
            animation: wave-rise linear both;
            animation-timeline: view();
            animation-range: entry 0% cover 40%;
          }
        }
        @keyframes wave-rise {
          from { transform: translate3d(32%, 55%, 0); }
          to { transform: translate3d(0, 0, 0); }
        }

        @media (prefers-reduced-motion: reduce) {
          .wave-front, .wave-back, .wave-rise { animation: none; }
        }
      `}</style>
    </div>
  );
}
