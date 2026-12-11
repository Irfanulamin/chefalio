import { Button } from "@/components/ui/button";
import Link from "next/link";
import { BookOpenIcon } from "@phosphor-icons/react/dist/ssr";

export default function CookbooksNotFound() {
  return (
    <div className="page-root flex items-center justify-center min-h-[70vh]">
      <div className="flex flex-col items-center text-center px-4 max-w-sm">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
          style={{ backgroundColor: "var(--cs-accent-muted)" }}
        >
          <BookOpenIcon size={28} style={{ color: "var(--cs-accent)" }} />
        </div>
        <h1
          className="text-2xl font-bold mb-2 tracking-tight"
          style={{ color: "var(--cs-text-primary)" }}
        >
          Cookbook not found
        </h1>
        <p className="text-sm mb-6" style={{ color: "var(--cs-text-secondary)" }}>
          This cookbook doesn&apos;t exist or may have been removed.
        </p>
        <Button asChild>
            <Link href="/cookbooks">Browse cookbooks</Link>
          </Button>
      </div>
    </div>
  );
}
