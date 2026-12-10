"use client";

import AuthLayout from "@/components/common/AuthLayout";
import { AuthLink, AuthNotice, AuthPrimaryLink, AuthSubmit } from "@/components/common/AuthBits";
import { AuthField } from "@/components/common/AuthField";
import { useForm } from "@tanstack/react-form";
import { toast } from "sonner";
import * as z from "zod";
import { useAuth } from "@/hooks/useAuth";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const resetToken = searchParams.get("token") ?? "";
  const { resetPassword, isLoading } = useAuth();

  const resetPasswordSchema = z
    .object({
      newPassword: z.string().min(6, "Password must be at least 6 characters"),
      confirmPassword: z.string(),
    })
    .refine((data) => data.newPassword === data.confirmPassword, {
      message: "Passwords do not match",
      path: ["confirmPassword"],
    });

  const form = useForm({
    defaultValues: { newPassword: "", confirmPassword: "" },
    validators: { onSubmit: resetPasswordSchema },
    onSubmit: async ({ value }) => {
      if (!resetToken) {
        toast.error("Reset token is missing. Please use the link from your email.", {
          position: "bottom-right",
        });
        return;
      }
      try {
        await resetPassword({ resetToken, newPassword: value.newPassword });
        toast.success("Your password has been reset successfully.", {
          position: "bottom-right",
        });
      } catch (err: Error | unknown) {
        const errorMessage =
          err instanceof Error ? err.message : "Something went wrong. Please try again.";
        toast.error(errorMessage, { position: "bottom-right" });
      }
    },
  });

  // No token in the URL: the link was broken, used, or expired.
  if (!resetToken) {
    return (
      <AuthLayout
        title="That link didn't work."
        subtitle="Reset links expire, and each one works only once."
        footer={<AuthLink href="/sign-in">Back to sign in</AuthLink>}
      >
        <AuthPrimaryLink href="/forgot-password">Send me a new link</AuthPrimaryLink>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Set a new password."
      subtitle="Pick something you haven't used here before."
      footer={
        <>
          Back to <AuthLink href="/sign-in">sign in</AuthLink>
        </>
      }
    >
      <form
        className="space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          form.handleSubmit();
        }}
      >
        <div className="space-y-4">
          <AuthField
            form={form}
            name="newPassword"
            label="New password"
            placeholder="At least 6 characters"
            type="password"
            autoComplete="new-password"
          />
          <AuthField
            form={form}
            name="confirmPassword"
            label="Confirm it"
            placeholder="Type it again"
            type="password"
            autoComplete="new-password"
          />
        </div>

        <AuthNotice>Use at least 6 characters. A number or symbol makes it stronger.</AuthNotice>

        <AuthSubmit pending={isLoading} pendingLabel="Saving…">
          Save new password
        </AuthSubmit>
      </form>
    </AuthLayout>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense>
      <ResetPasswordForm />
    </Suspense>
  );
}
