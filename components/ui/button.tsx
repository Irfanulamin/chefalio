import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import { CircleNotchIcon } from "@phosphor-icons/react/dist/ssr";

import { cn } from "@/lib/utils";

/**
 * Crumb's one button: a keycap.
 *
 * The look lives in globals.css under `[data-slot="button"]` (search for
 * "Keycap"): the button is the skirt, `::before` is the raised top face,
 * and a solid edge plus a soft cast shadow give it height. Pressing sinks
 * the face and drops the key onto its edge. This file only picks shape and
 * size; the CSS reads `data-variant` and `data-size`, so keep those attributes.
 *
 * Variants follow shadcn: default (lime), secondary (black), outline,
 * ghost (flat until hovered), destructive (red) and link.
 * `xl` is the landing page's hero size.
 */
const buttonVariants = cva(
  "relative inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold tracking-[-0.01em] outline-none " +
    "focus-visible:ring-[3px] focus-visible:ring-[color-mix(in_oklab,var(--brand-lime)_70%,transparent)] focus-visible:ring-offset-2 focus-visible:ring-offset-white " +
    "disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45 aria-busy:cursor-progress " +
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[1.15em]",
  {
    variants: {
      variant: {
        default: "",
        secondary: "",
        outline: "",
        ghost: "",
        destructive: "",
        link: "h-auto rounded-none px-0 text-(--brand-forest) underline decoration-transparent underline-offset-4 hover:decoration-current",
      },
      size: {
        xs: "h-8 px-3 text-[13px]",
        sm: "h-9 px-4 text-[14px]",
        default: "h-11 px-5 text-[15px]",
        lg: "h-12 px-7 text-[15px]",
        xl: "h-14 px-8 text-[16px]",
        "icon-xs": "size-8 p-0 text-[14px]",
        "icon-sm": "size-9 p-0 text-[14px]",
        icon: "size-11 p-0 text-[15px]",
        "icon-lg": "size-12 p-0 text-[16px]",
      },
    },
    compoundVariants: [
      { variant: "link", size: ["xs", "sm", "default", "lg", "xl"], className: "h-auto px-0" },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    /** Shows a spinner in place of the leading content and disables the button. */
    loading?: boolean;
  };

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  loading = false,
  disabled,
  children,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      aria-busy={loading || undefined}
      disabled={asChild ? undefined : disabled || loading}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {loading && !asChild ? (
        <>
          <CircleNotchIcon className="animate-spin" weight="bold" aria-hidden />
          {children}
        </>
      ) : (
        children
      )}
    </Comp>
  );
}

export { Button, buttonVariants };
