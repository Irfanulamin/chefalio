import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/common/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What Chefalio, a portfolio demo, stores and why.",
};

const SUMMARY = [
  "Chefalio is a portfolio demo, not a real business.",
  "It only stores what an account needs to work.",
  "Payments are Stripe test mode. No real card is ever charged.",
  "No ads, no tracking, no analytics.",
];

const SECTIONS: LegalSection[] = [
  {
    id: "what-gets-stored",
    heading: "What gets stored",
    body: "Nothing until you sign up. After that, only what your account needs:",
    points: [
      "Your name, username, email and profile photo.",
      "The recipes you save, the chefs you follow and the orders you place.",
      "Your password, hashed with bcrypt. Nobody can read it, including me.",
    ],
  },
  {
    id: "payments",
    heading: "Payments",
    body: "Checkout runs on Stripe in test mode. Card details go straight to Stripe and never touch Chefalio's servers. No real money moves.",
  },
  {
    id: "services",
    heading: "Services it uses",
    body: "A few outside services do the heavy lifting. Each one only gets what its job needs:",
    points: [
      "Cloudinary hosts recipe and cookbook images.",
      "Resend sends verification, password-reset and order-receipt emails.",
      "Google handles “Sign in with Google”, only if you choose it.",
      "Stripe runs the test checkout.",
    ],
  },
  {
    id: "cookies",
    heading: "Cookies",
    body: "Only the ones that keep you signed in. They're httpOnly, so scripts on the page can't read them. Nothing tracks you across sites.",
  },
  {
    id: "demo-accounts",
    heading: "Demo accounts",
    body: "The demo user, chef and admin accounts are shared and read-only. Anything you see in them is sample data, not someone's real information.",
  },
  {
    id: "deleting-your-data",
    heading: "Deleting your data",
    body: "It's a demo, so the data may be wiped at any time. Want your account gone sooner? Get in touch through irfanalamin.dev and it'll be deleted.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="What Chefalio stores, why, and who else touches it. In plain words."
      summary={SUMMARY}
      sections={SECTIONS}
    />
  );
}
