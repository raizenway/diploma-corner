import { agenda, agendaKicker } from "@/lib/content";
import { HashtagTitle } from "@/components/site/hashtag-title";
import { EventCard } from "@/components/site/event-card";

/**
 * Katalog event publik (FR-006 s.d. FR-010).
 * Data masih statis dari `lib/content`; diganti API saat backend tersedia.
 */
export default function EventPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <div className="mb-10">
        <HashtagTitle prefix="#Acara" suffix="Mendatang" size="lg" />
        <p className="mt-4 max-w-xl font-body text-base text-ink-muted">
          {agendaKicker.lead} Pendaftaran terbuka untuk Member dan Guest.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {agenda.map((event) => (
          <EventCard key={event.title} event={event} />
        ))}
      </div>
    </section>
  );
}
