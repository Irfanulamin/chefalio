/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useId, useState } from "react";
import type { Icon } from "@phosphor-icons/react";
import {
  EyeIcon,
  EyeSlashIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react/dist/ssr";

/**
 * The auth form's input, in the landing page's vocabulary: white, rounded,
 * forest border and a soft lime ring on focus. The password reveal is a
 * real button with a focus ring, and errors are tied to the input with
 * aria-describedby and announced with role="alert".
 */
export function AuthField({
  form,
  name,
  label,
  placeholder,
  type = "text",
  autoComplete,
  icon: FieldIcon,
}: {
  form: any;
  name: string;
  label: string;
  placeholder?: string;
  type?: string;
  autoComplete?: string;
  /** Leading glyph that names the field at a glance — a person for a name,
      an @ for a handle, an envelope for email, a lock for a password. */
  icon?: Icon;
}) {
  const [reveal, setReveal] = useState(false);
  const reactId = useId();

  const isPassword = type === "password";
  const inputType = isPassword ? (reveal ? "text" : "password") : type;

  const id = `${reactId}-${name}`;
  const errorId = `${id}-error`;

  return (
    <form.Field name={name}>
      {(field: any) => {
        const invalid = field.state.meta.isTouched && !field.state.meta.isValid;
        const messages: string[] = (field.state.meta.errors ?? []).map((e: any) =>
          typeof e === "string" ? e : (e?.message ?? String(e)),
        );

        return (
          <div className="space-y-1.5">
            <label
              htmlFor={id}
              className="block text-[14px] font-medium"
              style={{ color: "var(--cs-text-primary)" }}
            >
              {label}
            </label>

            <div className="relative">
              {FieldIcon && (
                <FieldIcon
                  size={17}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2"
                  style={{ color: "var(--cs-text-tertiary)" }}
                  aria-hidden
                />
              )}

              <input
                id={id}
                name={name}
                type={inputType}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder={placeholder}
                autoComplete={autoComplete}
                aria-invalid={invalid || undefined}
                aria-describedby={invalid ? errorId : undefined}
                className={[
                  "h-12 w-full rounded-2xl text-[15px] outline-none",
                  "transition-[border-color,box-shadow,background-color] duration-150",
                  "placeholder:text-[var(--cs-text-tertiary)]",
                  "focus:border-[var(--brand-forest)] focus:shadow-[0_0_0_4px_color-mix(in_srgb,var(--brand-lime)_30%,transparent)]",
                  FieldIcon ? "pl-10" : "pl-4",
                  isPassword ? "pr-12" : "pr-4",
                ].join(" ")}
                style={{
                  border: `1px solid ${
                    invalid ? "var(--cs-danger-fg)" : "var(--cs-border-default)"
                  }`,
                  backgroundColor: "var(--brand-white)",
                  color: "var(--cs-text-primary)",
                }}
              />

              {isPassword && (
                <button
                  type="button"
                  onClick={() => setReveal((v) => !v)}
                  aria-label={reveal ? "Hide password" : "Show password"}
                  aria-pressed={reveal}
                  className="focus-ring absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full transition-colors duration-150 hover:bg-[var(--cs-hover)]"
                  style={{ color: "var(--cs-text-tertiary)" }}
                >
                  {reveal ? <EyeSlashIcon size={17} /> : <EyeIcon size={17} />}
                </button>
              )}
            </div>

            {invalid && messages.length > 0 && (
              <p
                id={errorId}
                role="alert"
                className="flex items-start gap-1.5 text-[13px]"
                style={{ color: "var(--cs-danger-fg)" }}
              >
                <WarningCircleIcon
                  size={13}
                  weight="fill"
                  className="mt-px shrink-0"
                  aria-hidden
                />
                {messages.join(", ")}
              </p>
            )}
          </div>
        );
      }}
    </form.Field>
  );
}

export default AuthField;
