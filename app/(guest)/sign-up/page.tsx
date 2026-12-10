"use client";

import AuthLayout from "@/components/common/AuthLayout";
import {
  AuthDivider,
  AuthLink,
  AuthSecondary,
  AuthSubmit,
} from "@/components/common/AuthBits";
import { AuthField } from "@/components/common/AuthField";
import { MailPreview, ProfilePreview } from "@/components/common/AuthStage";
import { OAuthButtons } from "@/components/common/OAuthButtons";
import { useForm } from "@tanstack/react-form";
import { toast } from "sonner";
import * as z from "zod";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import { ArrowClockwiseIcon } from "@phosphor-icons/react/dist/ssr";

export default function RegisterPage() {
  const { register, resendVerification, isResendingVerification } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState<string | null>(null);

  const registerSchema = z.object({
    fullName: z
      .string()
      .min(1, "Full name is required")
      .max(50, "Full name must be at most 50 characters"),
    username: z
      .string()
      .min(3, "Username must be at least 3 characters")
      .max(30, "Username must be at most 30 characters"),
    email: z.string().min(1, "Email is required").email("Invalid email format"),
    password: z.string().min(6, "Password must be at least 6 characters"),
  });

  const form = useForm({
    defaultValues: { fullName: "", username: "", email: "", password: "" },
    validators: { onSubmit: registerSchema },
    onSubmit: async ({ value }) => {
      setIsSubmitting(true);
      try {
        const data = await register(value);
        setRegisteredEmail(data.email);
      } catch (err: Error | unknown) {
        const errorMessage =
          err instanceof Error
            ? err.message
            : "Failed to create account. Please try again.";
        toast.error(errorMessage, { position: "bottom-right" });
      } finally {
        setIsSubmitting(false);
      }
    },
  });

  const handleResend = async () => {
    if (!registeredEmail) return;
    try {
      await resendVerification({ usernameOrEmail: registeredEmail });
      toast.success("Verification email sent!", { position: "bottom-right" });
    } catch {
      toast.error("Failed to resend. Please try again.", {
        position: "bottom-right",
      });
    }
  };

  // After submit: the account exists but needs verifying. The stage shows
  // the exact email that's on its way.
  if (registeredEmail) {
    return (
      <AuthLayout
        title="Check your email."
        subtitle={
          <>
            We sent a verification link to{" "}
            <span className="font-medium" style={{ color: "var(--cs-text-primary)" }}>
              {registeredEmail}
            </span>
            . Open it to activate your account.
          </>
        }
        footer={
          <>
            Already verified? <AuthLink href="/sign-in">Sign in</AuthLink>
          </>
        }
        stage={
          <MailPreview
            email={registeredEmail}
            subject="Verify your email"
            body="One tap and your account is active. The link works once."
            cta="Verify my email"
          />
        }
      >
        <div className="space-y-3">
          <AuthSecondary onClick={handleResend} disabled={isResendingVerification}>
            <ArrowClockwiseIcon
              size={15}
              className={isResendingVerification ? "animate-spin" : ""}
            />
            {isResendingVerification ? "Sending…" : "Resend the email"}
          </AuthSecondary>
          <p className="text-[14px]" style={{ color: "var(--cs-text-tertiary)" }}>
            Nothing after a few minutes? Check your spam folder.
          </p>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Create your account."
      subtitle="Free to browse and save. You only pay for cookbooks you keep."
      footer={
        <>
          Already have an account? <AuthLink href="/sign-in">Sign in</AuthLink>
        </>
      }
      stageShape="tall"
      stage={
        <form.Subscribe
          selector={(s) =>
            [s.values.fullName, s.values.username, s.values.email, s.values.password.length] as const
          }
        >
          {([fullName, username, email, pwLen]) => (
            <ProfilePreview name={fullName} username={username} email={email} passwordLength={pwLen} />
          )}
        </form.Subscribe>
      }
    >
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
          <div className="grid gap-4 sm:grid-cols-2">
            <AuthField
              form={form}
              name="fullName"
              label="Full name"
              placeholder="Sarah Mitchell"
              autoComplete="name"
            />
            <AuthField
              form={form}
              name="username"
              label="Username"
              placeholder="sarahcooks"
              autoComplete="username"
            />
          </div>
          <AuthField
            form={form}
            name="email"
            label="Email"
            placeholder="you@example.com"
            type="email"
            autoComplete="email"
          />
          <AuthField
            form={form}
            name="password"
            label="Password"
            placeholder="At least 6 characters"
            type="password"
            autoComplete="new-password"
          />
        </div>

        <AuthSubmit pending={isSubmitting} pendingLabel="Creating account…">
          Create account
        </AuthSubmit>
      </form>

      <AuthDivider label="or" />
      <OAuthButtons />
    </AuthLayout>
  );
}
