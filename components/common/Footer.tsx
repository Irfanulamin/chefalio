import Link from "next/link";

/**
 * Footer, Apple-style: wordmark and one row of links, then a quiet legal
 * line. Links follow the landing page top to bottom, then sign-up. App routes
 * (/recipes, /chefs…) are left out: they need an account, so a guest who
 * clicked them would only be sent to sign-in.
 */

const LINKS = [
  { label: "Who it's for", href: "/#personas" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "FAQ", href: "/#faq" },
  { label: "Create account", href: "/sign-up" },
];

const LEGAL = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
];

const linkClass = "transition-colors duration-200 hover:text-[var(--cs-text-primary)]";

export const Footer = () => {
  return (
    <footer className="w-full" style={{ borderTop: "1px solid var(--cs-border-subtle)" }}>
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
          <Link
            href="/"
            className="w-fit select-none text-xl font-semibold"
            style={{ color: "var(--cs-text-primary)", letterSpacing: "-0.03em" }}
          >
            Chefalio
          </Link>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[15px]" style={{ color: "var(--cs-text-secondary)" }}>
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div
          className="flex flex-col gap-2 py-6 text-[13px] md:flex-row md:items-center md:justify-between"
          style={{ borderTop: "1px solid var(--cs-border-subtle)", color: "var(--cs-text-tertiary)" }}
        >
          <p>© {new Date().getFullYear()} Chefalio. A portfolio demo.</p>
          <ul className="flex gap-5">
            {LEGAL.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
