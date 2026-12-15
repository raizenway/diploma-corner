import Link from "next/link";
import { HashtagTitle } from "@/components/site/hashtag-title";

/**
 * Gerbang Class / LMS (FR-002, FR-011 s.d. FR-014).
 * Class hanya dapat diakses Member yang sudah masuk. Katalog modul dan
 * paket tes ditambahkan setelah autentikasi backend tersedia.
 */
export default function ClassPage() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 py-24 text-center lg:px-10">
      <HashtagTitle prefix="#Class" suffix="Dipcor" size="lg" />
      <p className="max-w-xl font-body text-base italic leading-relaxed text-ink-muted">
        Modul PDF, paket tes persiapan kerja, dan template CV hanya tersedia
        untuk Member. Masuk dulu untuk melanjutkan belajarmu.
      </p>
      <Link
        href="/masuk"
        className="inline-flex shrink-0 items-center justify-center rounded-pill bg-ink px-6 py-3 font-body text-base font-bold italic text-white transition-colors hover:bg-ink/90"
      >
        Masuk sebagai Member
      </Link>
      <p className="font-body text-sm italic text-ink-muted">
        Belum punya akun?{" "}
        <Link href="/daftar" className="font-bold text-ink underline">
          Daftar di sini
        </Link>
      </p>
    </section>
  );
}
