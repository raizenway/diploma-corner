import { articlePreviews } from "@/lib/content";
import { HashtagTitle } from "@/components/site/hashtag-title";

/**
 * Daftar artikel publik (FR-020). Tanpa kategori dan tanpa nama tim penulis.
 * Data masih statis dari `lib/content`; diganti API saat backend tersedia.
 */
export default function ArtikelPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <div className="mb-10">
        <HashtagTitle prefix="#Artikel" suffix="Terbaru" size="lg" />
        <p className="mt-4 max-w-xl font-body text-base text-ink-muted">
          Tulisan dari komunitas untuk menemani langkahmu pascakampus.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-3">
        {articlePreviews.map((article) => (
          <article
            key={article.title}
            className="flex flex-col gap-3 rounded-[18px] border-2 border-primary-soft bg-surface p-6"
          >
            <p className="font-body text-xs font-bold italic uppercase tracking-wide text-ink-muted">
              {article.publishedAt}
            </p>
            <h2 className="font-body text-xl font-bold italic leading-[1.25] text-ink">
              {article.title}
            </h2>
            <p className="font-body text-sm italic leading-relaxed text-ink-muted">
              {article.excerpt}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
