"use client";

import { useEffect, useState } from "react";

/**
 * "On this page" rail for the legal pages. Scroll-spy uses one
 * IntersectionObserver (no scroll listeners), and the marker that shows the
 * current section is a transform on a single element, so it stays smooth.
 */
export function LegalToc({ items }: { items: { id: string; heading: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => !!el);

    // A thin band about a third of the way down the viewport: whichever
    // section crosses it is the one being read.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  const index = Math.max(0, items.findIndex((i) => i.id === active));

  return (
    <nav aria-label="On this page">
      <p
        className="text-[12px] font-medium uppercase"
        style={{ color: "var(--cs-text-tertiary)", letterSpacing: "0.08em" }}
      >
        On this page
      </p>
      <div className="relative mt-4">
        <span aria-hidden className="absolute inset-y-0 left-0 w-px" style={{ background: "var(--cs-border-subtle)" }} />
        <span
          aria-hidden
          className="toc-marker absolute left-0 top-0 h-9 w-[2px] rounded-full"
          style={{ background: "var(--brand-forest)", transform: `translateY(${index * 2.25}rem)` }}
        />
        <ul>
          {items.map((item, i) => {
            const on = item.id === active;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={on ? "location" : undefined}
                  className="flex h-9 items-center gap-3 pl-5 text-[14px] transition-colors duration-200 hover:text-[var(--cs-text-primary)]"
                  style={{ color: on ? "var(--cs-text-primary)" : "var(--cs-text-tertiary)" }}
                >
                  <span className="w-5 tabular-nums text-[12px]" style={{ color: "var(--cs-text-tertiary)" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{item.heading}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      <style>{`
        .toc-marker { transition: transform 420ms cubic-bezier(0.32, 0.72, 0, 1); }
        @media (prefers-reduced-motion: reduce) { .toc-marker { transition: none; } }
      `}</style>
    </nav>
  );
}
