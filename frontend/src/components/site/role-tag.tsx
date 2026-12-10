import { cn } from "@/lib/utils";

/**
 * Pill badge with one sharp corner, matching the `Role Tag` component in
 * UIUX/draft_v1.pen (used for speaker roles, photo captions, etc.).
 */
export interface RoleTagProps {
  label: string;
  className?: string;
}

export function RoleTag({ label, className }: RoleTagProps) {
  return (
    <span
      className={cn(
        "inline-block rounded-[24px] rounded-bl-[4px] bg-primary px-7 py-2.5 font-body text-base font-bold italic text-white",
        className
      )}
    >
      {label}
    </span>
  );
}
