import Link from "next/link";
import { CornerWave } from "./CornerWave";
import { CONTAINER, H2, HEAD_GAP, SECTION_Y } from "./section";
import { MaskedWords, Reveal } from "./reveal";


const PERSONAS = [
  {
    who: "Home cooks",
    line: "Find a dish, save it, cook it. Free.",
    cta: { label: "Browse recipes", href: "/recipes" },
  },
  {
    who: "Chefs",
    line: "Post recipes, sell your cookbook, keep 80%.",
    cta: { label: "Apply as a chef", href: "/apply-chef" },
  },
  {
    who: "Admins",
    line: "Approve chefs, track orders and revenue.",
    cta: { label: "Try the admin demo", href: "/sign-in" },
  },
];

export function PickYourSide() {
  return (
    <section id="personas" className={SECTION_Y}>
      <div className={CONTAINER}>
        <MaskedWords text="Pick your side." className="font-semibold" style={H2} />

        <div className={`${HEAD_GAP} grid grid-cols-1 gap-4 md:grid-cols-3`}>
          {PERSONAS.map(({ who, line, cta }, i) => (
            <Reveal key={who} delay={0.15 + i * 0.08} className="flex">
            <Link
              href={cta.href}
              className="group relative isolate flex w-full min-h-[260px] flex-col overflow-hidden rounded-[28px] p-7 md:p-8"
              style={{ backgroundColor: "var(--brand-white)", border: "1px solid var(--cs-border-subtle)" }}
            >
              <CornerWave seed={i} />

              <h3
                className="relative text-2xl font-semibold md:text-[28px]"
                style={{ color: "var(--cs-text-primary)", letterSpacing: "-0.03em" }}
              >
                {who}
              </h3>
              <p className="relative mt-3 max-w-[26ch] text-base md:text-lg" style={{ color: "var(--cs-text-secondary)" }}>
                {line}
              </p>

              {/* The action: forest text. On hover an underline in the same
                  colour draws in left to right, set well below the text. */}
              <span className="relative mt-auto pt-8 text-[15px] font-semibold" style={{ color: "var(--brand-forest)" }}>
                <span className="persona-cta">{cta.label}</span>
              </span>

            </Link>
            </Reveal>
          ))}
        </div>
      </div>

      <style>{`
        .persona-cta { position: relative; }
        .persona-cta::after {
          content: "";
          position: absolute;
          left: 0; right: 0;
          bottom: -6px; /* clear gap under the text, not hugging it */
          height: 1.5px;
          border-radius: 1px;
          background: currentColor;
          transform: scaleX(0);
          transform-origin: right center;
          transition: transform 420ms cubic-bezier(0.65, 0, 0.35, 1);
        }
        .group:hover .persona-cta::after,
        .group:focus-visible .persona-cta::after {
          transform: scaleX(1);
          transform-origin: left center;
        }
        @media (prefers-reduced-motion: reduce) {
          .persona-cta::after { transition: none; }
        }
      `}</style>
    </section>
  );
}

export default PickYourSide;
