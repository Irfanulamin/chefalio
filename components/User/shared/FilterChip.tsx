"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

type FilterChipProps = {
  children: ReactNode;
  active: boolean;
  onToggle: () => void;
  /** Rendered after the label — the removable active-filter chips use an ✕. */
  trailing?: ReactNode;
  disabled?: boolean;
  className?: string;
};

/**
 * The app's one filter control: difficulty, tags, author, everything.
 *
 * Built on the site's Button, so a chip presses like every other key.
 * Colour means *selected* and nothing else: a selected chip is the black
 * key, an unselected one the white key, which is the only way a glance at
 * a filter bar can answer "what am I filtered by".
 */
export function FilterChip({
  children,
  active,
  onToggle,
  trailing,
  disabled = false,
  className = "",
}: FilterChipProps) {
  return (
    <Button
      type="button"
      variant={active ? "secondary" : "outline"}
      size="xs"
      onClick={onToggle}
      disabled={disabled}
      data-active={active}
      aria-pressed={active}
      className={className}
    >
      {children}
      {trailing}
    </Button>
  );
}

export default FilterChip;
