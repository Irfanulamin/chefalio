"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import AuthLayout from "@/components/common/AuthLayout";
import { AuthLink, AuthNotice, AuthPrimaryLink, AuthSecondary } from "@/components/common/AuthBits";
import { ArrowClockwiseIcon } from "@phosphor-icons/react/dist/ssr";

const REDIRECT_SECONDS = 3;

function VerifyEmailContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const { verifyEmail, resendVerification, isResendingVerification } = useAuth();

  // A link with no token is broken from the start: no need for an effect to say so.
  const [status, setStatus] = useState<"loading" | "success" | "error">(token ? "loading" : "error");
  const [errorMsg, setErrorMsg] = useState(token ? "" : "There's no verification token in this link.");
  const [home, setHome] = useState("/recipes");
  const [seconds, setSeconds] = useState(REDIRECT_SECONDS);
  const [resendInput, setResendInput] = useState("");
  const [resendSent, setResendSent] = useState(false);
  const calledRef = useRef(false);

  useEffect(() => {
    if (calledRef.current) return;
    calledRef.current = true;

    if (!token) return;

    verifyEmail({ token })
      .then((data) => {
        setHome(
          data.role === "chef" ? "/chef/dashboard" : data.role === "admin" ? "/admin/dashboard" : "/recipes",
        );
        setStatus("success");
      })
      .catch((err) => {
        setStatus("error");
        setErrorMsg(err instanceof Error ? err.message : "Verification failed. The link may have expired.");
      });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Count down out loud, then go.
  useEffect(() => {
    if (status !== "success") return;
    if (seconds <= 0) {
      router.push(home);
      return;
    }
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [status, seconds, home, router]);

  const handleResend = async () => {
    const target = resendInput.trim();
    if (!target) return;
    try {
      await resendVerification({ usernameOrEmail: target });
    } catch {
      // The server answers the same either way, so nobody can probe for accounts.
    }
    setResendSent(true);
  };

  const copy = {
    loading: { title: "Verifying your email.", subtitle: "Hang on, this takes a second." },
    success: { title: "You're in.", subtitle: `Your account is active. Taking you there in ${seconds}…` },
    error: { title: "We couldn't verify that.", subtitle: errorMsg || "Verification links expire, and each one works once." },
  }[status];

  return (
    <AuthLayout
      title={copy.title}
      subtitle={copy.subtitle}
      footer={<AuthLink href="/sign-in">Back to sign in</AuthLink>}
    >
      {status === "loading" && (
        <div className="flex items-center gap-3 text-[15px]" style={{ color: "var(--cs-text-secondary)" }}>
          <span
            aria-hidden
            className="size-4 animate-spin rounded-full border-2 border-t-transparent"
            style={{ borderColor: "var(--brand-forest)", borderTopColor: "transparent" }}
          />
          Checking your link…
        </div>
      )}

      {status === "success" && <AuthPrimaryLink href={home}>Go now</AuthPrimaryLink>}

      {status === "error" &&
        (resendSent ? (
          <AuthNotice tone="success">
            If that account exists and isn&apos;t verified yet, a new link is on its way.
          </AuthNotice>
        ) : (
          <div className="space-y-3">
            <label
              htmlFor="resend-target"
              className="block text-[14px] font-medium"
              style={{ color: "var(--cs-text-primary)" }}
            >
              Email or username
            </label>
            <input
              id="resend-target"
              type="text"
              value={resendInput}
              onChange={(e) => setResendInput(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              className="h-12 w-full rounded-2xl px-4 text-[15px] outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-[var(--cs-text-tertiary)] focus:border-[var(--brand-forest)] focus:shadow-[0_0_0_4px_color-mix(in_srgb,var(--brand-lime)_30%,transparent)]"
              style={{
                border: "1px solid var(--cs-border-default)",
                backgroundColor: "var(--brand-white)",
                color: "var(--cs-text-primary)",
              }}
            />
            <AuthSecondary onClick={handleResend} disabled={isResendingVerification || !resendInput.trim()}>
              <ArrowClockwiseIcon size={15} className={isResendingVerification ? "animate-spin" : ""} />
              {isResendingVerification ? "Sending…" : "Send a fresh link"}
            </AuthSecondary>
          </div>
        ))}
    </AuthLayout>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense>
      <VerifyEmailContent />
    </Suspense>
  );
}
