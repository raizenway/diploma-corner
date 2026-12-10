"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Matches the `Input Field` component in UIUX/draft_v1.pen: pill-shaped
 * input with a leading icon, bold italic label, and focus/error states.
 */
export interface InputFieldProps
  extends Omit<React.ComponentProps<"input">, "size"> {
  label: string;
  icon: React.ReactNode;
  error?: boolean;
}

export function InputField({
  label,
  icon,
  error = false,
  className,
  id,
  ...props
}: InputFieldProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;

  return (
    <div className="flex w-full max-w-[360px] flex-col gap-2">
      <label
        htmlFor={inputId}
        className="font-body text-sm font-bold italic text-ink"
      >
        {label}
      </label>
      <div
        className={cn(
          "flex items-center gap-2.5 rounded-pill border px-5 py-3.5 transition-colors has-focus-visible:border-primary has-focus-visible:bg-primary-soft has-focus-visible:border-[2.5px]",
          error ? "border-danger" : "border-ink"
        )}
      >
        <span
          className={cn(
            "flex shrink-0 items-center justify-center text-ink-subtle",
            error && "text-danger"
          )}
        >
          {icon}
        </span>
        <input
          id={inputId}
          className={cn(
            "w-full bg-transparent font-body text-base text-ink placeholder:text-ink-subtle focus:outline-none",
            className
          )}
          {...props}
        />
      </div>
    </div>
  );
}
