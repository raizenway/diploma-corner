import Image from "next/image";
import { CalendarDays, Clock3, MapPin, Video } from "lucide-react";
import type { AgendaEvent } from "@/lib/content";
import { InfoRow } from "./info-row";
import { SiteButton } from "./button";

/**
 * Matches the `Event Card` component in UIUX/draft_v1.pen: a photo cover
 * with hashtag + mode badge, then title, meta rows, seats and a CTA.
 */
export function EventCard({ event }: { event: AgendaEvent }) {
  const PlaceIcon = event.placeIcon === "video" ? Video : MapPin;

  return (
    <article className="flex w-full max-w-[380px] flex-col overflow-hidden rounded-[18px] border-2 border-primary bg-surface shadow-[0_0_18px_0_rgba(255,192,69,0.33)]">
      <div className="relative h-[220px] w-full bg-surface">
        <div className="absolute left-6 top-7 flex flex-col gap-0.5">
          <span className="font-body text-2xl font-extrabold italic">
            <span className="text-ink">{event.hashtagPrefix}</span>
            <span className="text-primary">{event.hashtagSuffix}</span>
          </span>
          <span className="font-body text-sm font-semibold italic text-ink-muted">
            {event.episode}
          </span>
        </div>
        <div className="absolute bottom-[52px] left-6 rounded-[16px] rounded-bl-[3px] bg-primary px-4 py-1.5">
          <span className="font-body text-[13px] font-bold italic text-white">
            {event.mode}
          </span>
        </div>
        <div className="absolute bottom-[14px] right-6 size-[124px] overflow-hidden rounded-full ring-[6px] ring-primary ring-inset">
          <Image
            src={event.coverPhoto}
            alt={event.title}
            width={124}
            height={124}
            className="size-full object-cover"
          />
        </div>
      </div>
      <div className="flex flex-col gap-3.5 border-t-2 border-primary-soft px-6 pb-6 pt-5">
        <h3 className="font-body text-xl font-bold italic leading-[1.25] text-ink">
          {event.title}
        </h3>
        <div className="flex flex-col gap-2">
          <InfoRow
            size="compact"
            icon={<CalendarDays className="size-[17px]" />}
            value={event.date}
          />
          <InfoRow
            size="compact"
            icon={<Clock3 className="size-[17px]" />}
            value={event.time}
          />
          <InfoRow
            size="compact"
            icon={<PlaceIcon className="size-[17px]" />}
            value={event.place}
          />
        </div>
        <div className="flex items-center justify-between pt-1.5">
          <span className="font-body text-sm italic text-ink-muted">
            {event.seats}
          </span>
          <SiteButton variant="dark" size="sm">
            Daftar
          </SiteButton>
        </div>
      </div>
    </article>
  );
}
