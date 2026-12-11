"use client";

import { Button } from "@/components/ui/button";

export type Segment<T extends string> = {
  id: T;
  label: string;
  Icon?: React.ElementType;
};

type SegmentedTabsProps<T extends string> = {
  segments: readonly Segment<T>[];
  value: T;
  onChange: (value: T) => void;
  /** Names the group for screen readers, e.g. "Activity sections". */
  label: string;
};

/**
 * The segmented control used by Activity and by a chef's profile.
 *
 * Both screens had grown their own copy — same idea, subtly different
 * padding, radius and shadow — which is the "same control, two
 * appearances" problem that makes an app feel assembled rather than
 * designed.
 *
 * Each tab is the site's Button: the selected one is a raised white key,
 * the rest are flat ghost keys that rise when hovered, all in one track.
 */
export function SegmentedTabs<T extends string>({
  segments,
  value,
  onChange,
  label,
}: SegmentedTabsProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className="inline-flex w-fit max-w-full gap-1 overflow-x-auto rounded-full p-1"
      style={{
        backgroundColor: "var(--cs-surface-3)",
        border: "1px solid var(--cs-border-subtle)",
      }}
    >
      {segments.map(({ id, label: segmentLabel, Icon }) => {
        const selected = value === id;

        return (
          <Button
            key={id}
            role="tab"
            aria-selected={selected}
            variant={selected ? "outline" : "ghost"}
            size="sm"
            onClick={() => onChange(id)}
            style={{ color: selected ? "var(--cs-text-primary)" : "var(--cs-text-secondary)" }}
          >
            {Icon && (
              <Icon
                size={16}
                weight={selected ? "fill" : "regular"}
                style={selected ? { color: "var(--cs-accent-text)" } : undefined}
              />
            )}
            {segmentLabel}
          </Button>
        );
      })}
    </div>
  );
}

export default SegmentedTabs;
