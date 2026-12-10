"use client";

import { useState } from "react";
import { Accordion as AccordionPrimitive } from "radix-ui";
import { PlusIcon } from "@phosphor-icons/react/dist/ssr";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
} from "@/components/ui/accordion";
import { CONTAINER, H2, HEAD_GAP, SECTION_Y } from "./section";

/**
 * FAQ: a chat on the left, the accordion on the right. Opening a question
 * also plays it in the chat like a DM: the question goes out as a sent
 * bubble, three typing dots, then the answer lands. The chat panel is a
 * fixed height and the accordion column reserves room for its tallest
 * answer, so nothing moves the page. Each switch remounts the thread (key),
 * so the CSS keyframes replay with no timers. Below lg the chat is hidden
 * and the accordion carries the answers on its own.
 */

const QNA = [
  {
    q: "Is it free?",
    a: "Yes. Every recipe is free to read. You only pay if you buy a cookbook.",
  },
  {
    q: "How do cookbooks work?",
    a: "Pay once and the chef ships a printed copy to your door.",
  },
  {
    q: "How do I become a chef?",
    a: "Sign up, then apply. Once an admin approves you, you can post recipes and sell cookbooks.",
  },
  {
    q: "What do chefs earn?",
    a: "80% of every cookbook sale. You set the price.",
  },
  {
    q: "Can I try the admin side?",
    a: "Yes. Sign in with the demo admin account. It's read-only, so click around freely.",
  },
];

export const FAQ = () => {
  const [open, setOpen] = useState(QNA[0].q);
  const current = QNA.find((x) => x.q === open) ?? QNA[0];

  return (
    <section id="faq" className={SECTION_Y}>
      <div className={CONTAINER}>
        <h2
          className="font-semibold"
          style={H2}
        >
          Questions? Quick ones.
        </h2>

        <div className={`${HEAD_GAP} grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16`}>
          {/* ── Chat (left) ───────────────────────────────────────── */}
          <div
            className="relative isolate hidden h-[420px] flex-col overflow-hidden rounded-[28px] lg:sticky lg:top-32 lg:flex"
            style={{ background: "var(--brand-mist)", border: "1px solid var(--cs-border-subtle)" }}
          >
            {/* Aurora behind the thread: three pre-blurred blobs in the hero's
                colours drifting slowly. Only transforms animate. */}
            <span aria-hidden className="faq-blob faq-blob-1" />
            <span aria-hidden className="faq-blob faq-blob-2" />
            <span aria-hidden className="faq-blob faq-blob-3" />

            <div
              className="relative flex items-center gap-3 px-5 py-4"
              style={{
                background: "color-mix(in srgb, var(--brand-white) 55%, transparent)",
                borderBottom: "1px solid var(--cs-border-subtle)",
              }}
            >
              <span aria-hidden className="faq-orb relative size-8 shrink-0 rounded-full" />
              <span className="flex flex-col leading-tight">
                <span className="text-[15px] font-semibold" style={{ color: "var(--cs-text-primary)" }}>
                  Chefalio
                </span>
                <span className="mt-0.5 flex items-center gap-1.5 text-[12px]" style={{ color: "var(--cs-text-secondary)" }}>
                  <span aria-hidden className="size-1.5 rounded-full" style={{ background: "var(--brand-lime)" }} />
                  Active now
                </span>
              </span>
            </div>

            <div key={current.q} aria-hidden className="relative flex flex-1 flex-col justify-end gap-3 p-5">
              <p
                className="faq-sent max-w-[80%] self-end rounded-[20px] rounded-br-md px-4 py-2.5 text-[15px]"
                style={{
                  background: "var(--brand-forest)",
                  color: "var(--brand-white)",
                  boxShadow: "0 8px 24px -10px color-mix(in srgb, var(--brand-forest) 70%, transparent)",
                }}
              >
                {current.q}
              </p>
              <div className="relative self-start">
                <span
                  className="faq-typing absolute bottom-0 left-0 flex gap-1 rounded-[20px] rounded-bl-md px-4 py-3.5"
                  style={{ background: "var(--brand-white)" }}
                >
                  {[0, 1, 2].map((d) => (
                    <span
                      key={d}
                      className="faq-dot size-1.5 rounded-full"
                      style={{ background: "var(--cs-text-tertiary)", animationDelay: `${d * 140}ms` }}
                    />
                  ))}
                </span>
                <p
                  className="faq-reply max-w-[320px] rounded-[20px] rounded-bl-md px-4 py-2.5 text-[15px] leading-relaxed"
                  style={{
                    background: "var(--brand-white)",
                    color: "var(--cs-text-primary)",
                    boxShadow: "0 8px 30px -12px color-mix(in srgb, var(--brand-lime) 80%, transparent)",
                  }}
                >
                  {current.a}
                </p>
              </div>
            </div>
          </div>

          {/* ── Accordion (right) ─────────────────────────────────── */}
          {/* Reserves room for every row plus the tallest answer, so opening
              one fills space that's already there: the page never moves. */}
          <div className="min-h-[40rem] md:min-h-[38rem] lg:min-h-[36rem]">
            <Accordion
              type="single"
              value={open}
              onValueChange={(v) => v && setOpen(v)}
              style={{ borderTop: "1px solid var(--cs-border-default)" }}
            >
              {QNA.map(({ q, a }, i) => (
                <AccordionItem
                  key={q}
                  value={q}
                  className="border-b-0"
                  style={{ borderBottom: "1px solid var(--cs-border-default)" }}
                >
                  <AccordionPrimitive.Header className="flex">
                    <AccordionPrimitive.Trigger className="group flex flex-1 cursor-pointer items-center gap-5 rounded-lg py-6 text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-lime)]">
                      <span className="w-6 shrink-0 text-[13px] tabular-nums text-[var(--cs-text-tertiary)] transition-colors duration-300 group-data-[state=open]:text-[var(--brand-forest)]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className="flex-1 text-lg font-semibold md:text-xl"
                        style={{ color: "var(--cs-text-primary)", letterSpacing: "-0.02em" }}
                      >
                        {q}
                      </span>
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[var(--cs-border-default)] text-[var(--brand-forest)] transition-colors duration-300 group-data-[state=open]:border-[var(--brand-forest)] group-data-[state=open]:bg-[var(--brand-forest)] group-data-[state=open]:text-[var(--brand-white)]">
                        <PlusIcon
                          size={14}
                          weight="bold"
                          aria-hidden
                          className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-data-[state=open]:rotate-45"
                        />
                      </span>
                    </AccordionPrimitive.Trigger>
                  </AccordionPrimitive.Header>
                  <AccordionContent className="pb-6 pl-11">
                    <p
                      className="max-w-[56ch] text-base md:text-lg"
                      style={{ color: "var(--cs-text-secondary)" }}
                    >
                      {a}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>

      <style>{`
        /* ── Aurora blobs ── */
        .faq-blob {
          /* Soft by construction (radial gradient), not by a blur filter: a
             filter on a moving layer is recomputed every frame. Only
             translate animates, so each blob stays one cached texture. */
          position: absolute;
          z-index: -1;
          border-radius: 9999px;
          will-change: transform;
          pointer-events: none;
        }
        .faq-blob-1 { width: 420px; height: 420px; left: -170px; bottom: -190px; background: radial-gradient(closest-side, color-mix(in srgb, #1b3a24 50%, transparent), transparent); animation: faq-drift-1 16s ease-in-out infinite alternate; }
        .faq-blob-2 { width: 380px; height: 380px; right: -140px; top: -30px; background: radial-gradient(closest-side, color-mix(in srgb, #a7d129 55%, transparent), transparent); animation: faq-drift-2 19s ease-in-out infinite alternate; }
        .faq-blob-3 { width: 360px; height: 360px; left: 25%; top: 35%; background: radial-gradient(closest-side, #dcebb4, transparent); animation: faq-drift-3 13s ease-in-out infinite alternate; }
        @keyframes faq-drift-1 { to { transform: translate3d(90px, -60px, 0); } }
        @keyframes faq-drift-2 { to { transform: translate3d(-110px, 80px, 0); } }
        @keyframes faq-drift-3 { to { transform: translate3d(-80px, -90px, 0); } }

        /* ── Glowing orb avatar: a lit sphere plus a soft halo that breathes. ── */
        .faq-orb {
          background: radial-gradient(circle at 32% 28%, #f5f9ec 0%, #a7d129 38%, #1b3a24 100%);
        }
        .faq-orb::after {
          content: "";
          position: absolute;
          inset: -6px;
          z-index: -1;
          border-radius: 9999px;
          background: radial-gradient(circle, color-mix(in srgb, #a7d129 70%, transparent), transparent 70%);
          animation: faq-halo 2.6s ease-in-out infinite;
        }
        @keyframes faq-halo { 0%, 100% { transform: scale(0.85); opacity: 0.6; } 50% { transform: scale(1.25); opacity: 1; } }

        /* Sent pops in at once; dots show 0.25s to 0.95s; the reply lands at 0.95s. */
        .faq-sent { transform-origin: bottom right; animation: faq-pop 420ms cubic-bezier(0.34, 1.4, 0.64, 1) both; }
        .faq-reply { transform-origin: bottom left; animation: faq-pop 460ms cubic-bezier(0.34, 1.4, 0.64, 1) 950ms both; }
        .faq-typing { transform-origin: bottom left; animation: faq-typing 950ms ease both; }
        .faq-dot { animation: faq-dot 900ms ease-in-out infinite; }
        @keyframes faq-pop {
          from { opacity: 0; transform: translateY(8px) scale(0.92); }
          to { opacity: 1; transform: none; }
        }
        @keyframes faq-typing {
          0%, 25% { opacity: 0; transform: scale(0.8); }
          38%, 90% { opacity: 1; transform: none; }
          100% { opacity: 0; transform: scale(0.9); }
        }
        @keyframes faq-dot {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.45; }
          30% { transform: translateY(-3px); opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .faq-sent, .faq-reply, .faq-dot, .faq-blob, .faq-orb::after { animation: none; }
          .faq-typing { display: none; }
        }
      `}</style>
    </section>
  );
};

export default FAQ;
