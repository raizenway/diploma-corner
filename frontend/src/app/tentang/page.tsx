import { footer, hero } from "@/lib/content";
import { HashtagTitle } from "@/components/site/hashtag-title";

/**
 * Halaman Tentang (FR-024). Bagian pengurus dan kontak masih placeholder
 * statis; data resmi menyusul bersama konten final komunitas.
 */
export default function TentangPage() {
  return (
    <>
      <section className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 py-20 text-center lg:px-10">
        <HashtagTitle prefix="#Tentang" suffix="Dipcor" size="lg" />
        <p className="font-display text-lg font-medium text-ink-subtle">
          {hero.tagline}
        </p>
        <p className="max-w-2xl font-body text-base italic leading-relaxed text-ink-muted">
          {hero.vision}
        </p>
      </section>

      <section id="pengurus" className="bg-primary-soft/40 py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <h2 className="mb-6 font-body text-2xl font-extrabold italic text-ink md:text-3xl">
            Pengurus
          </h2>
          <p className="font-body text-base italic leading-relaxed text-ink-muted">
            Daftar pengurus Diploma Corner akan ditampilkan di sini. Konten
            masih dalam penyusunan oleh tim.
          </p>
        </div>
      </section>

      <section id="kontak" className="mx-auto max-w-4xl px-6 py-20 lg:px-10">
        <h2 className="mb-6 font-body text-2xl font-extrabold italic text-ink md:text-3xl">
          Kontak
        </h2>
        <p className="font-body text-base italic leading-relaxed text-ink-muted">
          Sapa kami di Instagram{" "}
          <a
            href="https://instagram.com/diplomacorner"
            target="_blank"
            rel="noreferrer"
            className="font-bold text-ink underline"
          >
            @{footer.handle}
          </a>{" "}
          — {footer.tagline}.
        </p>
      </section>
    </>
  );
}
