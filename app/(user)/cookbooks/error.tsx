"use client";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { WarningCircleIcon } from "@phosphor-icons/react/dist/ssr";

export default function CookbooksError({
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
        <p className="text-sm mb-5" style={{ color: "var(--cs-text-secondary)" }}>
          We couldn&apos;t load the cookbooks page.
        </p>
        <div className="flex items-center gap-3">
          <Button onClick={reset}>
            Try again
          </Button>
          <Button asChild variant="outline">
            <Link href="/cookbooks">Back to cookbooks</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
