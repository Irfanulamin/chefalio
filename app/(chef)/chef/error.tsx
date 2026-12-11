"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { WarningCircleIcon } from "@phosphor-icons/react/dist/ssr";

export default function ChefError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex items-center justify-center min-h-[60vh] p-6">
      <div className="flex flex-col items-center text-center max-w-sm w-full">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
          style={{ backgroundColor: "#fef2f2", border: "1px solid #fecaca" }}
        >
          <WarningCircleIcon size={28} weight="fill" style={{ color: "#b91c1c" }} />
        </div>

        <h1 className="text-xl font-semibold mb-2" style={{ color: "var(--cs-text-primary)" }}>
          Something went wrong
        </h1>
        <p className="text-sm mb-1" style={{ color: "var(--cs-text-secondary)" }}>
          An error occurred in your chef studio.
        </p>
        {error.message && (
          <p
            className="text-xs font-mono mb-6 px-3 py-2 rounded-lg w-full text-left truncate"
            style={{ backgroundColor: "var(--cs-surface-3)", color: "var(--cs-text-tertiary)" }}
          >
            {error.message}
          </p>
        )}

        <div className="flex flex-col gap-2.5 w-full">
          <Button onClick={reset} className="w-full">
            Try again
          </Button>
          <Button asChild variant="outline" className="w-full">
            <Link href="/chef/dashboard">Back to dashboard</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
