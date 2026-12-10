import { cn } from "@/lib/utils";

/**
 * Hashtag-branded title, e.g. `#PojokNgopi`, matching the `Hashtag Title`
 * component in UIUX/draft_v1.pen: bold italic DM Sans, prefix in ink,
 * suffix in primary, optional underline rule and episode caption.
 */
export interface HashtagTitleProps {
  prefix: string;
  suffix: string;
  episode?: string;
  size?: "lg" | "md" | "sm";
  underline?: boolean;
  className?: string;
}

const sizeClasses: Record<NonNullable<HashtagTitleProps["size"]>, string> = {
  lg: "text-4xl md:text-5xl",
  md: "text-2xl md:text-3xl",
  sm: "text-xl",
};

export function HashtagTitle({
  prefix,
  suffix,
  episode,
  size = "md",
  underline = false,
  className,
}: HashtagTitleProps) {
  return (
    <div className={cn("flex flex-col items-start gap-1.5", className)}>
      <span
        className={cn(
          "font-body font-extrabold italic tracking-tight",
          sizeClasses[size],
          underline && "border-b-[2.5px] border-ink pb-1.5"
        )}
      >
        <span className="text-ink">{prefix}</span>
        <span className="text-primary">{suffix}</span>
      </span>
      {episode ? (
        <span className="font-body font-semibold italic text-ink-muted text-sm">
          {episode}
        </span>
      ) : null}
    </div>
  );
}
