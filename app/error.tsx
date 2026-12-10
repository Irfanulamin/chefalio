"use client";

import { useEffect } from "react";
import { useProfile } from "@/hooks/useAuth";
import {
  StatusPage,
  StatusSecondaryAction,
  StatusButtonAction,
  useHomeHref,
} from "@/components/common/StatusPage";

/**
 * The runtime error boundary — catches whatever the 404 page doesn't:
 * something in a Server or Client Component actually throwing. Next.js
 * requires this to be a Client Component and hands it `reset`, which
 * re-renders the boundary's subtree rather than reloading the page —
 * worth trying first, since plenty of these are transient (a flaky
 * request, a race on first paint) rather than a real, sticky bug.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { profile } = useProfile();
  const homeHref = useHomeHref(profile);

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusPage
      tone="danger"
      title="Something broke."
      description="Not your fault. It's often a one-off, so try again first."
      footnote={error.digest ? `Ref ${error.digest}` : undefined}
      actions={
        <>
          <StatusButtonAction variant="primary" onClick={() => reset()}>
            Try again
          </StatusButtonAction>
          <StatusSecondaryAction href={homeHref}>
            Take me home
          </StatusSecondaryAction>
        </>
      }
    />
  );
}
