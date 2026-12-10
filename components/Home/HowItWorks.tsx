import { CheckIcon, MagnifyingGlassIcon } from "@phosphor-icons/react/dist/ssr";
import { CONTAINER, H2, HEAD_GAP, SECTION_Y } from "./section";

/**
 * How it works: three steps, each with a tiny live slice of the product
 * instead of an icon. Find it types a search, Cook it ticks off
 * ingredients, Sell it splits a sale 80/20. Pure CSS loops (transform,
 * opacity, clip) on small elements, so they cost next to nothing; with
 * reduced motion each one rests on its finished state.
 */

const STEPS = [
  { n: "01", title: "Find it.", line: "Search recipes by name, tag or chef. All free.", Demo: FindDemo },
  { n: "02", title: "Cook it.", line: "Ingredients first, steps in order, zero backstory.", Demo: CookDemo },
  { n: "03", title: "Sell it.", line: "Chefs bundle recipes into a printed cookbook and keep 80%.", Demo: SellDemo },
];

/* ── Demos ─────────────────────────────────────────────────────────── */

function FindDemo() {
  return (
    <div className="w-full max-w-[280px]">
      <div
        className="flex h-11 items-center gap-2.5 rounded-full px-4"
        style={{ background: "var(--brand-white)", border: "1px solid var(--cs-border-default)" }}
      >
        <MagnifyingGlassIcon size={16} style={{ color: "var(--cs-text-tertiary)" }} />
        <span className="hiw-type text-[14px]" style={{ color: "var(--cs-text-primary)" }}>
          creamy pad thai
        </span>
      </div>
      <ul className="mt-2.5 space-y-1.5">
        {["78%", "62%", "70%"].map((w, i) => (
          <li
            key={i}
            className="hiw-result flex items-center gap-3 rounded-xl p-2"
            style={{ background: "var(--brand-white)", ["--i" as string]: i }}
          >
            <span className="size-7 shrink-0 rounded-md" style={{ background: "var(--brand-sage)" }} />
            <span className="flex-1 space-y-1.5">
              <span className="block h-2 rounded-full" style={{ width: w, background: "var(--cs-border-default)" }} />
              <span className="block h-2 w-1/3 rounded-full" style={{ background: "var(--cs-border-subtle)" }} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CookDemo() {
  return (
    <ul className="w-full max-w-[280px] space-y-2">
      {["200 g rice noodles", "2 eggs, beaten", "1 lime, juiced"].map((item, i) => (
        <li
          key={item}
          className="hiw-step flex items-center gap-3 rounded-2xl px-3.5 py-3"
          style={{ background: "var(--brand-white)", ["--i" as string]: i }}
        >
          <span
            className="relative flex size-5 shrink-0 items-center justify-center rounded-full"
            style={{ border: "1.5px solid var(--cs-border-default)" }}
          >
            <span
              className="hiw-tick absolute inset-[-1.5px] flex items-center justify-center rounded-full"
              style={{ background: "var(--brand-forest)", color: "var(--brand-white)" }}
            >
              <CheckIcon size={11} weight="bold" />
            </span>
          </span>
          <span className="hiw-item relative text-[14px]" style={{ color: "var(--cs-text-primary)" }}>
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

function SellDemo() {
  return (
    <div className="relative w-full max-w-[280px]">
      <div className="rounded-2xl p-4" style={{ background: "var(--brand-white)" }}>
        <div className="flex items-baseline justify-between">
          <span className="text-[13px]" style={{ color: "var(--cs-text-tertiary)" }}>
            Cookbook sold
          </span>
          <span className="text-[13px] tabular-nums" style={{ color: "var(--cs-text-tertiary)" }}>
            $30.00
          </span>
        </div>
        <p className="mt-1 text-[15px] font-medium" style={{ color: "var(--cs-text-primary)" }}>
          Weeknight Noodles
        </p>
        <div className="mt-4 flex h-2.5 gap-[3px] overflow-hidden rounded-full">
          <span className="hiw-bar block h-full w-[80%] rounded-full" style={{ background: "var(--brand-forest)" }} />
          <span className="block h-full flex-1 rounded-full" style={{ background: "var(--brand-sage)" }} />
        </div>
        <div className="mt-2.5 flex justify-between text-[12px] tabular-nums">
          <span style={{ color: "var(--cs-text-primary)" }}>You keep $24.00</span>
          <span style={{ color: "var(--cs-text-tertiary)" }}>Fee $6.00</span>
        </div>
      </div>
      <span
        className="hiw-toast absolute -top-3 right-3 rounded-full px-3 py-1 text-[12px] font-medium tabular-nums"
        style={{ background: "var(--brand-lime)", color: "var(--brand-ink)" }}
      >
        +$24.00
      </span>
    </div>
  );
}

/* ── Section ───────────────────────────────────────────────────────── */

export function HowItWorks() {
  return (
    <section id="how-it-works" className={SECTION_Y}>
      <div className={CONTAINER}>
        <h2
          className="font-semibold"
          style={H2}
        >
          Three steps. That&rsquo;s it.
        </h2>

        <div className={`${HEAD_GAP} grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-6`}>
          {STEPS.map(({ n, title, line, Demo }) => (
            <div key={title}>
              <div
                aria-hidden
                className="flex h-[260px] items-center justify-center rounded-[28px] p-6"
                style={{ background: "var(--brand-mist)", border: "1px solid var(--cs-border-subtle)" }}
              >
                <Demo />
              </div>
              <div className="mt-7 flex items-baseline gap-3">
                <span className="text-[13px] tabular-nums" style={{ color: "var(--cs-text-tertiary)" }}>
                  {n}
                </span>
                <h3
                  className="font-semibold"
                  style={{
                    color: "var(--cs-text-primary)",
                    fontSize: "clamp(1.5rem, 2.2vw, 1.875rem)",
                    letterSpacing: "-0.035em",
                    lineHeight: 1.1,
                  }}
                >
                  {title}
                </h3>
              </div>
              <p className="mt-3 max-w-[32ch] text-base md:text-lg" style={{ color: "var(--cs-text-secondary)" }}>
                {line}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        /* Every loop is 8s so the three demos breathe together. */
        .hiw-type {
          display: inline-block;
          overflow: hidden;
          white-space: nowrap;
          border-right: 1.5px solid var(--brand-forest);
          padding-right: 2px;
          animation: hiw-type 8s steps(15, end) infinite, hiw-caret 0.9s step-end infinite;
        }
        @keyframes hiw-type {
          0%, 6% { max-width: 0; }
          30%, 86% { max-width: 9.5em; }
          94%, 100% { max-width: 0; }
        }
        @keyframes hiw-caret { 50% { border-color: transparent; } }

        .hiw-result {
          opacity: 0;
          animation: hiw-result 8s cubic-bezier(0.32, 0.72, 0, 1) infinite;
          animation-delay: calc(var(--i) * 0.12s);
        }
        @keyframes hiw-result {
          0%, 32% { opacity: 0; transform: translateY(8px); }
          40%, 84% { opacity: 1; transform: none; }
          92%, 100% { opacity: 0; transform: translateY(-4px); }
        }

        .hiw-tick {
          transform: scale(0);
          animation: hiw-tick 8s cubic-bezier(0.34, 1.4, 0.64, 1) infinite;
          animation-delay: calc(var(--i) * 0.9s);
        }
        @keyframes hiw-tick {
          0%, 12% { transform: scale(0); }
          17%, 82% { transform: scale(1); }
          88%, 100% { transform: scale(0); }
        }
        .hiw-step { animation: hiw-dim 8s ease infinite; animation-delay: calc(var(--i) * 0.9s); }
        @keyframes hiw-dim {
          0%, 14% { opacity: 1; }
          20%, 82% { opacity: 0.55; }
          88%, 100% { opacity: 1; }
        }
        .hiw-item::after {
          content: "";
          position: absolute;
          left: 0; right: 0; top: 50%;
          height: 1px;
          background: currentColor;
          transform: scaleX(0);
          transform-origin: left center;
          animation: hiw-strike 8s cubic-bezier(0.65, 0, 0.35, 1) infinite;
        }
        .hiw-step .hiw-item::after { animation-delay: calc(var(--i) * 0.9s); }
        @keyframes hiw-strike {
          0%, 14% { transform: scaleX(0); }
          22%, 82% { transform: scaleX(1); }
          88%, 100% { transform: scaleX(0); transform-origin: right center; }
        }

        .hiw-bar {
          transform-origin: left center;
          animation: hiw-bar 8s cubic-bezier(0.32, 0.72, 0, 1) infinite;
        }
        @keyframes hiw-bar {
          0%, 10% { transform: scaleX(0); }
          32%, 86% { transform: scaleX(1); }
          94%, 100% { transform: scaleX(0); }
        }
        .hiw-toast {
          opacity: 0;
          animation: hiw-toast 8s cubic-bezier(0.34, 1.4, 0.64, 1) infinite;
        }
        @keyframes hiw-toast {
          0%, 32% { opacity: 0; transform: translateY(6px) scale(0.9); }
          38%, 84% { opacity: 1; transform: none; }
          90%, 100% { opacity: 0; transform: translateY(-4px); }
        }

        @media (prefers-reduced-motion: reduce) {
          .hiw-type, .hiw-result, .hiw-tick, .hiw-step, .hiw-item::after, .hiw-bar, .hiw-toast { animation: none; }
          .hiw-type { max-width: none; border-right-color: transparent; }
          .hiw-result, .hiw-toast { opacity: 1; }
          .hiw-tick, .hiw-item::after { transform: none; }
          .hiw-step { opacity: 0.55; }
        }
      `}</style>
    </section>
  );
}

export default HowItWorks;
