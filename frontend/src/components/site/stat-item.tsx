/**
 * Matches the `Stat Item` component in UIUX/draft_v1.pen: a big italic
 * number with a "+" suffix in primary, and a muted label underneath.
 */
export interface StatItemProps {
  value: string;
  suffix?: string;
  label: string;
}

export function StatItem({ value, suffix, label }: StatItemProps) {
  return (
    <div className="flex w-[260px] flex-col gap-1">
      <div className="flex items-end">
        <span className="font-body text-6xl font-extrabold italic tracking-tighter text-ink">
          {value}
        </span>
        {suffix ? (
          <span className="font-body text-6xl font-extrabold italic text-primary">
            {suffix}
          </span>
        ) : null}
      </div>
      <p className="font-body text-base font-medium italic text-ink-muted">
        {label}
      </p>
    </div>
  );
}
