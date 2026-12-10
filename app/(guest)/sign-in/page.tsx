"use client";

import AuthLayout from "@/components/common/AuthLayout";
import {
  AuthDivider,
  AuthLink,
  AuthNotice,
  AuthSecondary,
  AuthSubmit,
} from "@/components/common/AuthBits";
import { AuthField } from "@/components/common/AuthField";
import { OAuthButtons } from "@/components/common/OAuthButtons";
import { DemoRoles } from "@/components/common/AuthStage";
import { useForm } from "@tanstack/react-form";
import { toast } from "sonner";
import * as z from "zod";
import { useAuth } from "@/hooks/useAuth";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { ArrowClockwiseIcon } from "@phosphor-icons/react/dist/ssr";

// Fixed accounts from `seed-demo-accounts.js`, one per role — so anyone
// reviewing the project can get into every dashboard without registering
// or being handed real credentials out of band.
const DEMO_ACCOUNTS = [
  { role: "User", usernameOrEmail: "user@crumb-demo.com" },
  { role: "Chef", usernameOrEmail: "chef@crumb-demo.com" },
  { role: "Admin", usernameOrEmail: "admin@crumb-demo.com" },
] as const;
const DEMO_PASSWORD = "CrumbDemo123!";

function LoginForm() {
  const { login, resendVerification, isResendingVerification } = useAuth();
  const searchParams = useSearchParams();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [demoRole, setDemoRole] = useState<string | null>(null);
  const [unverifiedLogin, setUnverifiedLogin] = useState<string | null>(null);
  const [resendSent, setResendSent] = useState(false);

  const loginSchema = z.object({
    usernameOrEmail: z
      .string()
      .min(3, "Username or email must be at least 3 characters"),
    password: z.string().min(6, "Password must be at least 6 characters"),
  });

  const form = useForm({
    defaultValues: { usernameOrEmail: "", password: "" },
    validators: { onSubmit: loginSchema },
    onSubmit: async ({ value }) => {
      setIsSubmitting(true);
      setUnverifiedLogin(null);
      setResendSent(false);
      try {
        await login(value);
        toast.success("Signed in successfully!", { position: "bottom-right" });
      } catch (err: Error | unknown) {
        const errorMessage =
          err instanceof Error ? err.message : "Login failed. Please try again.";
        if (errorMessage.toLowerCase().includes("not verified")) {
          setUnverifiedLogin(value.usernameOrEmail);
        } else {
          toast.error(errorMessage, { position: "bottom-right" });
        }
      } finally {
        setIsSubmitting(false);
      }
    },
  });

  /* `autoComplete` was missing entirely, so password managers had to guess
     what these two fields were — and browsers wouldn't offer to fill or
     save the credential at all. */
  const fieldDefinitions = [
    {
      name: "usernameOrEmail",
      label: "Email or username",
      placeholder: "you@example.com",
      type: "text",
      autoComplete: "username",
    },
    {
      name: "password",
      label: "Password",
      placeholder: "Your password",
      type: "password",
      autoComplete: "current-password",
    },
  ];

  const handleResendFromLogin = async () => {
    if (!unverifiedLogin) return;
    try {
      await resendVerification({ usernameOrEmail: unverifiedLogin });
      setResendSent(true);
    } catch {
      setResendSent(true);
    }
  };

  const handleDemoLogin = async (role: (typeof DEMO_ACCOUNTS)[number]["role"]) => {
    const account = DEMO_ACCOUNTS.find((a) => a.role === role)!;
    setDemoRole(account.role);
    try {
      await login({
        usernameOrEmail: account.usernameOrEmail,
        password: DEMO_PASSWORD,
      });
      toast.success(`Signed in as demo ${account.role.toLowerCase()}`, {
        position: "bottom-right",
      });
    } catch (err: Error | unknown) {
      const errorMessage =
        err instanceof Error ? err.message : "Demo login failed.";
      toast.error(errorMessage, { position: "bottom-right" });
    } finally {
      setDemoRole(null);
    }
  };

  // Desktop: the demo panel is already beside the form, so flash it rather
  // than jump. Phones and tablets hide that panel and show plain buttons
  // under Google sign-in instead, so scroll to those.
  const pulseDemo = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!window.matchMedia("(min-width: 1024px)").matches) {
      document.getElementById("demo-buttons")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const el = document.getElementById("demo");
    if (!el) return;
    const panel = el.closest("[data-stage]") as HTMLElement | null;
    panel?.animate(
      [
        { boxShadow: "0 0 0 0 rgb(167 209 41 / 0)" },
        { boxShadow: "0 0 0 8px rgb(167 209 41 / 0.55)" },
        { boxShadow: "0 0 0 0 rgb(167 209 41 / 0)" },
      ],
      { duration: 900, easing: "cubic-bezier(0.32, 0.72, 0, 1)" },
    );
  };

  const justReset = searchParams.get("reset") === "success";
  const oauthError = searchParams.get("error");

  const oauthErrorMessages: Record<string, string> = {
    oauth_failed: "Google sign-in was cancelled or failed. Please try again.",
    account_deactivated:
      "Your account has been deactivated. Please contact support.",
  };
  const oauthErrorMessage = oauthError
    ? (oauthErrorMessages[oauthError] ??
      "Something went wrong. Please try again.")
    : null;

  return (
    <AuthLayout
      title="Welcome back."
      subtitle={
        <>
          Sign in to your saved recipes, cookbooks and dashboard.
          <a
            href="#demo"
            onClick={pulseDemo}
            className="mt-3 flex w-fit items-center gap-1.5 text-[15px] font-medium underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-200 hover:decoration-current"
            style={{ color: "var(--brand-forest)" }}
          >
            Just exploring? Use a demo account
            <span aria-hidden className="lg:hidden">↓</span>
            <span aria-hidden className="hidden lg:inline">→</span>
          </a>
        </>
      }
      stage={<DemoRoles onPick={handleDemoLogin} pending={demoRole} />}
      stageShape="tall"
      footer={
        <>
          Don&apos;t have an account? <AuthLink href="/sign-up">Sign up</AuthLink>
        </>
      }
    >
      <div className="space-y-5">
        {justReset && (
          <AuthNotice tone="success">
            Password reset successfully. Sign in with your new password.
          </AuthNotice>
        )}

        {oauthErrorMessage && (
          <AuthNotice tone="error">{oauthErrorMessage}</AuthNotice>
        )}

        {unverifiedLogin && (
          <AuthNotice tone="warning">
            <p>
              Your email is not verified. Check your inbox, or request a new
              link.
            </p>
            {resendSent ? (
              <p className="mt-1.5 font-medium">
                A new verification link has been sent if the account exists.
              </p>
            ) : (
              <button
                type="button"
                onClick={handleResendFromLogin}
                disabled={isResendingVerification}
                className="mt-2 inline-flex cursor-pointer items-center gap-1.5 font-semibold underline underline-offset-2 disabled:opacity-60"
              >
                <ArrowClockwiseIcon
                  size={13}
                  className={isResendingVerification ? "animate-spin" : ""}
                />
                {isResendingVerification
                  ? "Sending…"
                  : "Resend verification email"}
              </button>
            )}
          </AuthNotice>
        )}

        <form
          className={`space-y-5 transition-opacity duration-200 ${
            isSubmitting ? "pointer-events-none opacity-60" : ""
          }`}
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
        >
          <div className="space-y-4">
            {fieldDefinitions.map((fieldDef) => (
              <AuthField key={fieldDef.name} form={form} {...fieldDef} />
            ))}
          </div>

          <div className="flex justify-end">
            <Link
              href="/forgot-password"
              className="text-[14px] font-medium underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-200 hover:decoration-current"
              style={{ color: "var(--cs-text-secondary)" }}
            >
              Forgot your password?
            </Link>
          </div>

          <AuthSubmit pending={isSubmitting} pendingLabel="Signing in…">
            Sign in
          </AuthSubmit>
        </form>

        <div>
          <AuthDivider label="or" />
          <OAuthButtons />
        </div>

        {/* Below lg the demo panel is hidden, so the demo logins live here. */}
        <div id="demo-buttons" className="space-y-3 lg:hidden">
          <AuthDivider label="or try a demo" />
          {DEMO_ACCOUNTS.map((account) => (
            <AuthSecondary
              key={account.role}
              onClick={() => handleDemoLogin(account.role)}
              disabled={demoRole !== null}
            >
              {demoRole === account.role
                ? "Signing in…"
                : `Sign in as ${account.role === "Admin" ? "an" : "a"} ${account.role.toLowerCase()}`}
            </AuthSecondary>
          ))}
        </div>
      </div>
    </AuthLayout>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
