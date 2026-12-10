"use client";

import { useRouter } from "next/navigation";
import { useProfile } from "@/hooks/useAuth";
import {
  StatusPage,
  StatusPrimaryAction,
  StatusButtonAction,
  useHomeHref,
} from "@/components/common/StatusPage";

/**
 * The catch-all for any URL that doesn't match a route at all — including
 * ones outside every route group, which is why this can't lean on
 * `ConsoleShell` (that requires an authenticated layout context this page
 * may never have).
 *
 * The scoped `not-found.tsx` files (recipes, cookbooks, chefs) stay as they
 * are — this is only the fallback for everything those don't cover.
 */
export default function NotFound() {
  const router = useRouter();
  const { profile } = useProfile();
  const homeHref = useHomeHref(profile);

  return (
    <StatusPage
      tone="missing"
      title="This page doesn't exist."
      description="The link may be broken, or the page has moved."
      actions={
        <>
          <StatusPrimaryAction href={homeHref}>
            Take me home
          </StatusPrimaryAction>
          <StatusButtonAction onClick={() => router.back()}>
            Go back
          </StatusButtonAction>
        </>
      }
    />
  );
}
