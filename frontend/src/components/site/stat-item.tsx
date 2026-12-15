import { cn } from "@/lib/utils";

/**
 * Matches the `Stat Item` component in UIUX/draft_v1.pen: a big italic
 * number with a "+" suffix in primary, and a muted label underneath.
 * Use `dark` when placed on the ink statistics band of the homepage.
 */
export interface StatItemProps {
  value: string;
  suffix?: string;
  label: string;
  dark?: boolean;
}

export function StatItem({ value, suffix, label, dark = false }: StatItemProps) {
  return (
    <div className="flex w-[260px] flex-col gap-1">
      <div className="flex items-end">
        <span
          className={cn(
            "font-body text-6xl font-extrabold italic tracking-tighter",
            dark ? "text-white" : "text-ink"
          )}
        >
          {value}
        </span>
        {suffix ? (
          <span className="font-body text-6xl font-extrabold italic text-primary">
            {suffix}
          </span>
        ) : null}
      </div>
      <p
        className={cn(
          "font-body text-base font-medium italic",
          dark ? "text-white/70" : "text-ink-muted"
        )}
      >
        {label}
      </p>
    </div>
  );
}
