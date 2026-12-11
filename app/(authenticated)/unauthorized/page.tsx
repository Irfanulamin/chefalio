import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ShieldSlashIcon } from "@phosphor-icons/react/dist/ssr";

export default function UnauthorizedPage() {
  return (
    <div className="page-root flex items-center justify-center min-h-screen p-6">
      <div className="flex flex-col items-center text-center max-w-md w-full">
        {/* Icon */}
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6"
          style={{ backgroundColor: "#fee2e2", border: "1px solid #fecaca" }}
        >
          <ShieldSlashIcon size={40} weight="fill" style={{ color: "#b91c1c" }} />
        </div>

        <p
          className="text-xs font-semibold tracking-widest uppercase mb-2"
          style={{ color: "#b91c1c" }}
        >
          Error 401 · Unauthorized
        </p>

        <h1
          className="text-3xl font-bold mb-4"
          style={{ color: "var(--cs-text-primary)" }}
        >
          Access Restricted
        </h1>

        <p className="text-sm leading-relaxed mb-8" style={{ color: "var(--cs-text-secondary)" }}>
          You don&apos;t have permission to view this page. This area is restricted to authorized users only.
        </p>

        {/* Info panel */}
        <div
          className="w-full rounded-xl p-4 mb-8 text-left"
          style={{
            backgroundColor: "#fee2e2",
            border: "1px solid #fecaca",
          }}
        >
          <p className="text-xs leading-relaxed" style={{ color: "#b91c1c" }}>
            If you believe this is a mistake, please contact your workspace admin or sign in with the correct account.
          </p>
        </div>

        <div className="flex flex-col gap-3 w-full">
          <Button asChild className="w-full">
            <Link href="/sign-in">Sign in to continue</Link>
          </Button>
          <Button asChild variant="outline" className="w-full">
            <Link href="/">Go to home</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
