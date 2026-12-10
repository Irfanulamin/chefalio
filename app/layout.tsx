import type { Metadata } from "next";
import { Caveat, Geist, Pinyon_Script } from "next/font/google";
import "./globals.css";

import { twMerge } from "tailwind-merge";
import { MainLayoutProvider } from "../components/providers/MainLayoutProvider";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const pinyonScript = Pinyon_Script({
  variable: "--font-pinyon",
  weight: "400",
  subsets: ["latin"],
});

// Handwriting, used for the signature on the sign-up member card.
const caveat = Caveat({
  variable: "--font-caveat-src",
  weight: "500",
  subsets: ["latin"],
});

const siteUrl = "https://crumb.irfanulamin.dev";

const description =
  "Crumb is where chefs share recipes and sell cookbooks. Browse recipes for free, buy cookbooks from professional chefs, and publish your own.";

// Icons and the social card come from the file conventions in app/
// (icon.svg, favicon.ico, apple-icon.png, opengraph-image.png), so nothing
// here points at an image.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Crumb",
    // No %s: every page's tab reads just "Crumb", whatever title it sets.
    template: "Crumb",
  },
  description,
  keywords: [
    "crumb",
    "recipes",
    "cookbook",
    "chef",
    "cooking",
    "food",
    "recipe sharing",
    "buy cookbooks",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Crumb",
    title: "Crumb · Your feed, but make it dinner.",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Crumb · Your feed, but make it dinner.",
    description,
  },
  alternates: {
    canonical: siteUrl,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "Crumb",
      url: siteUrl,
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${siteUrl}/search?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Organization",
      name: "Crumb",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/brand/crumb-lockup.svg`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={twMerge(pinyonScript.variable, caveat.variable, geist.variable, "antialiased")}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <MainLayoutProvider>{children}</MainLayoutProvider>
      </body>
    </html>
  );
}
