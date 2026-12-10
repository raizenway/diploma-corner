import { BookOpen, CalendarDays, Clock3, Coffee, MapPin, Moon, Mountain } from "lucide-react";
import type { RoutineProgram } from "@/lib/content";

const decorativeIcons = {
  coffee: Coffee,
  "book-open": BookOpen,
  mountain: Mountain,
  "moon-star": Moon,
} as const;

const metaRows = (program: RoutineProgram) => [
  { icon: CalendarDays, value: program.day },
  { icon: Clock3, value: program.time },
  { icon: MapPin, value: program.place },
];

/**
 * Matches the `Routine Card` component in UIUX/draft_v1.pen: weekly
 * recurring program card with hashtag title and day/time/place meta
 * (DM Sans italic, not the Gabarito "Info" style).
 */
export function RoutineCard({ program }: { program: RoutineProgram }) {
  const Illustration = decorativeIcons[program.icon];

  return (
    <article className="relative flex h-[240px] w-[360px] max-w-full flex-col gap-4 overflow-hidden rounded-2xl border-2 border-primary bg-surface p-8 shadow-[0_0_18px_0_rgba(255,192,69,0.4)]">
      <Illustration className="absolute right-10 top-10 size-20 text-primary-soft" />
      <span className="font-body text-[32px] font-extrabold italic">
        <span className="text-ink">{program.prefix}</span>
        <span className="text-primary">{program.suffix}</span>
      </span>
      <div className="flex flex-col gap-2">
        {metaRows(program).map(({ icon: Icon, value }) => (
          <div key={value} className="flex items-center gap-2.5">
            <Icon className="size-[18px] shrink-0 text-primary-strong" />
            <span className="font-body text-lg font-medium italic text-ink">
              {value}
            </span>
          </div>
        ))}
      </div>
    </article>
  );
}
