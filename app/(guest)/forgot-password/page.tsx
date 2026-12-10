"use client";

import AuthLayout from "@/components/common/AuthLayout";
import { AuthLink, AuthSecondary, AuthSubmit } from "@/components/common/AuthBits";
import { AuthField } from "@/components/common/AuthField";
import { useForm } from "@tanstack/react-form";
import { toast } from "sonner";
import * as z from "zod";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";

export default function ForgotPasswordPage() {
  const { forgotPassword, isLoading } = useAuth();
  const [sent, setSent] = useState(false);

  const forgotPasswordSchema = z.object({
    email: z.email("Invalid email format"),
  });

  const form = useForm({
    defaultValues: { email: "" },
    validators: { onSubmit: forgotPasswordSchema },
    onSubmit: async ({ value }) => {
      try {
        await forgotPassword(value);
        setSent(true);
      } catch (err: Error | unknown) {
        const errorMessage =
          err instanceof Error
            ? err.message
            : "Something went wrong. Please try again.";
        toast.error(errorMessage, { position: "bottom-right" });
      }
    },
  });

  return (
    <AuthLayout
      title={sent ? "Check your email." : "Forgot your password?"}
      subtitle={
        sent
          ? "If that email has an account, the reset link is on its way."
          : "Type your email and we'll send you a link to set a new one."
      }
      footer={
        <>
          Remembered it? <AuthLink href="/sign-in">Back to sign in</AuthLink>
        </>
      }
    >
      {sent ? (
        <AuthSecondary onClick={() => setSent(false)}>Use a different email</AuthSecondary>
      ) : (
        <form
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
        >
          <AuthField
            form={form}
            name="email"
            label="Email"
            placeholder="you@example.com"
            type="email"
            autoComplete="email"
          />
          <AuthSubmit pending={isLoading} pendingLabel="Sending…">
            Send reset link
          </AuthSubmit>
        </form>
      )}
    </AuthLayout>
  );
}
