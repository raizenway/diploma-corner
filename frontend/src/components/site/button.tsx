import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Brand button, matching the `Button` component in UIUX/draft_v1.pen
 * (variants: primary, dark, outline, link). Pill-shaped (radius-pill),
 * bold italic label, optional trailing icon.
 */
const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-pill font-body font-bold italic transition-colors disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-primary text-ink hover:bg-primary-strong",
        dark: "bg-ink text-white hover:bg-ink/90",
        outline: "border border-ink text-ink bg-transparent hover:bg-ink/5",
        "outline-light":
          "border border-white text-white bg-transparent hover:bg-white/10",
        link: "bg-[#2D8CFF] text-white font-semibold not-italic hover:bg-[#2D8CFF]/90",
      },
      size: {
        default: "px-6 py-3 text-base",
        sm: "px-5 py-2.5 text-sm",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface SiteButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  icon?: boolean;
}

export function SiteButton({
  className,
  variant,
  size,
  icon = true,
  children,
  ...props
}: SiteButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {children}
      {icon && variant !== "link" ? (
        <ArrowUpRight className={size === "sm" ? "size-4" : "size-[18px]"} />
      ) : null}
    </button>
  );
}
