import { CheckIcon } from "@phosphor-icons/react/dist/ssr";
import { Header } from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { LegalToc } from "@/components/common/LegalToc";

/**
 * Shell for Privacy Policy and Terms of Service. A header block (title,
 * intro, last-updated line), then a sticky
 * "On this page" rail beside numbered sections. An "At a glance" card sits on
 * top so a skimmer gets the gist without reading the rest.
 */

export type LegalSection = {
  id: string;
  heading: string;
  body: string;
  points?: string[];
};


const UPDATED = "10 December 2026";

export function LegalPage({
  title,
  intro,
  summary,
  sections,
}: {
  title: string;
  intro: string;
  summary: string[];
  sections: LegalSection[];
}) {
  const words = [intro, ...summary, ...sections.flatMap((s) => [s.body, ...(s.points ?? [])])]
    .join(" ")
    .split(/\s+/).length;
  const minutes = Math.max(1, Math.round(words / 200));

  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-6xl px-5 pb-28 pt-32 md:px-8 md:pb-40 md:pt-40">
        {/* ── Header block ───────────────────────────────────────── */}
        <div className="max-w-3xl">

          <h1
            className="font-semibold"
            style={{
              color: "var(--cs-text-primary)",
              fontSize: "clamp(2.5rem, 6vw, 4.25rem)",
              lineHeight: 1.02,
              letterSpacing: "-0.045em",
            }}
          >
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg md:text-xl" style={{ color: "var(--cs-text-secondary)" }}>
            {intro}
          </p>
          <p className="mt-6 text-[14px]" style={{ color: "var(--cs-text-tertiary)" }}>
            Last updated {UPDATED} · {minutes} min read
          </p>
        </div>

        <div
          className="mt-14 grid gap-12 pt-12 md:mt-16 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-20"
          style={{ borderTop: "1px solid var(--cs-border-subtle)" }}
        >
          {/* ── Rail ─────────────────────────────────────────────── */}
          <aside className="hidden lg:block">
            <div className="sticky top-32">
              <LegalToc items={sections.map(({ id, heading }) => ({ id, heading }))} />
            </div>
          </aside>

          {/* ── Content ──────────────────────────────────────────── */}
          <div className="max-w-2xl">
            <div
              className="rounded-3xl p-6 md:p-8"
              style={{ background: "var(--brand-mist)", border: "1px solid var(--cs-border-subtle)" }}
            >
              <p className="text-[15px] font-semibold" style={{ color: "var(--cs-text-primary)" }}>
                At a glance
              </p>
              <ul className="mt-4 space-y-3">
                {summary.map((line) => (
                  <li
                    key={line}
                    className="flex gap-3 text-[15px] leading-relaxed"
                    style={{ color: "var(--cs-text-secondary)" }}
                  >
                    <span
                      className="mt-[3px] flex size-[18px] shrink-0 items-center justify-center rounded-full"
                      style={{ background: "var(--brand-forest)", color: "var(--brand-white)" }}
                    >
                      <CheckIcon size={11} weight="bold" />
                    </span>
                    {line}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              {sections.map((s, i) => (
                <section
                  key={s.id}
                  id={s.id}
                  className="scroll-mt-32 py-10"
                  style={i > 0 ? { borderTop: "1px solid var(--cs-border-subtle)" } : undefined}
                >
                  <div className="flex items-baseline gap-4">
                    <span className="tabular-nums text-[13px]" style={{ color: "var(--cs-text-tertiary)" }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h2
                      className="text-2xl font-semibold"
                      style={{ color: "var(--cs-text-primary)", letterSpacing: "-0.025em" }}
                    >
                      {s.heading}
                    </h2>
                  </div>
                  <div className="md:pl-[2.15rem]">
                    <p
                      className="mt-4 text-base leading-relaxed md:text-[17px]"
                      style={{ color: "var(--cs-text-secondary)" }}
                    >
                      {s.body}
                    </p>
                    {s.points && (
                      <ul className="mt-5 space-y-2.5">
                        {s.points.map((pt) => (
                          <li
                            key={pt}
                            className="flex gap-3 text-base leading-relaxed md:text-[17px]"
                            style={{ color: "var(--cs-text-secondary)" }}
                          >
                            <span
                              aria-hidden
                              className="mt-[0.7em] size-1.5 shrink-0 rounded-full"
                              style={{ background: "var(--brand-forest)" }}
                            />
                            {pt}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
