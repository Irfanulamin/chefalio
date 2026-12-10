import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/common/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The ground rules for using Chefalio, a portfolio demo.",
};

const SUMMARY = [
  "Chefalio is a portfolio demo. Look around and try things.",
  "Checkout is Stripe test mode. Nothing ships and nobody is charged.",
  "What you post stays yours. Keep it decent.",
  "It's provided as is and may be reset at any time.",
];

const SECTIONS: LegalSection[] = [
  {
    id: "its-a-demo",
    heading: "It's a demo",
    body: "Chefalio exists to show how a full product is built, end to end. Nothing is for sale, no cookbook ships and no chef is paid.",
  },
  {
    id: "your-account",
    heading: "Your account",
    body: "You can sign up with email or Google. Keep your password to yourself; you're responsible for what happens under your account.",
  },
  {
    id: "test-payments",
    heading: "Test payments only",
    body: "Checkout uses Stripe's test mode. Use Stripe's test card numbers to try it. A real card won't be charged.",
  },
  {
    id: "demo-accounts",
    heading: "Demo accounts",
    body: "The demo user, chef and admin accounts are read-only, so anyone can look around without breaking anything.",
  },
  {
    id: "your-content",
    heading: "Your content",
    body: "Recipes and photos you post stay yours. By posting them you let Chefalio show them on the site. Don't post anything that is:",
    points: [
      "Illegal, hateful or harassing.",
      "Copied from someone else without permission.",
      "Spam or advertising.",
    ],
  },
  {
    id: "no-guarantees",
    heading: "No guarantees",
    body: "Chefalio is provided as is. It may go down, change, or be reset at any time, and content may be removed without notice.",
  },
];

export default function TermsOfServicePage() {
  return (
    <LegalPage
      title="Terms of Service"
      intro="The ground rules. Short version: look around, try things, don't expect a cookbook in the mail."
      summary={SUMMARY}
      sections={SECTIONS}
    />
  );
}
