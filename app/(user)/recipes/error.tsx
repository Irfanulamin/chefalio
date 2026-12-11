"use client";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { WarningCircleIcon } from "@phosphor-icons/react/dist/ssr";

export default function RecipesError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="page-root flex items-center justify-center min-h-[70vh]">
      <div className="flex flex-col items-center text-center px-4 max-w-sm">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
          style={{ backgroundColor: "#fee2e2" }}
        >
          <WarningCircleIcon size={28} style={{ color: "#b91c1c" }} />
        </div>
        <h1
          className="text-2xl font-bold mb-2 tracking-tight"
          style={{ color: "var(--cs-text-primary)" }}
        >
          Something went wrong
        </h1>
        <p className="text-sm mb-1" style={{ color: "var(--cs-text-secondary)" }}>
          We couldn&apos;t load the recipes page.
        </p>
        {error.message && (
          <p
            className="text-xs font-mono mb-5 px-3 py-2 rounded-lg max-w-full truncate"
            style={{
              backgroundColor: "var(--cs-surface-3)",
              color: "var(--cs-text-tertiary)",
            }}
          >
            {error.message}
          </p>
        )}
        <div className="flex items-center gap-3">
          <Button onClick={reset}>
            Try again
          </Button>
          <Button asChild variant="outline">
            <Link href="/recipes">Back to recipes</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
