import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Icon + label row, matching the `Info Row` component in
 * UIUX/draft_v1.pen (date/time/location/seats rows). `strong` renders
 * the leading emphasised word (e.g. "Sabtu,"), `value` the rest.
 */
export interface InfoRowProps {
  icon: ReactNode;
  strong?: string;
  value: string;
  size?: "default" | "compact";
  className?: string;
}

export function InfoRow({
  icon,
  strong,
  value,
  size = "default",
  className,
}: InfoRowProps) {
  return (
    <div className={cn("flex items-center gap-3.5", className)}>
      <span
        className={cn(
          "flex shrink-0 items-center justify-center text-primary-strong",
          size === "default" ? "size-10" : "size-[17px]"
        )}
      >
        {icon}
      </span>
      <span
        className={cn(
          "font-display text-ink",
          size === "default" ? "text-2xl" : "text-[15px]"
        )}
      >
        {strong ? <span className="font-bold">{strong} </span> : null}
        <span className="font-normal">{value}</span>
      </span>
    </div>
  );
}
