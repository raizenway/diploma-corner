import { CalendarDays, MapPin } from "lucide-react";
import { jobPreviews } from "@/lib/content";
import { HashtagTitle } from "@/components/site/hashtag-title";

/**
 * Daftar lowongan publik (FR-019). Lamaran dilakukan melalui tautan
 * eksternal perusahaan; tidak ada filter jurusan dan tidak ada bookmark.
 * Data masih statis dari `lib/content`; diganti API saat backend tersedia.
 */
export default function LowonganPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <div className="mb-10">
        <HashtagTitle prefix="#Peluang" suffix="Karier" size="lg" />
        <p className="mt-4 max-w-xl font-body text-base text-ink-muted">
          Lowongan terbaru dari perusahaan mitra. Klik detail untuk melamar
          melalui tautan resmi perusahaan.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-3">
        {jobPreviews.map((job) => (
          <article
            key={job.position}
            className="flex flex-col gap-3 rounded-[18px] border-2 border-primary-soft bg-surface p-6"
          >
            <p className="font-body text-sm font-bold italic text-primary">
              {job.company}
            </p>
            <h2 className="font-body text-xl font-bold italic leading-[1.25] text-ink">
              {job.position}
            </h2>
            <div className="flex flex-col gap-1.5 font-body text-sm italic text-ink-muted">
              <span className="inline-flex items-center gap-2">
                <MapPin className="size-4" />
                {job.location} · {job.workSystem}
              </span>
              <span className="inline-flex items-center gap-2">
                <CalendarDays className="size-4" />
                {job.contractType} · Tenggat {job.deadline}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
