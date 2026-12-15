import Link from "next/link";
import { HashtagTitle } from "@/components/site/hashtag-title";

const inputClass =
  "w-full rounded-2xl border-2 border-primary-soft bg-surface px-4 py-3 font-body text-sm text-ink outline-none focus:border-primary";

/**
 * Laman masuk Member & Management (FR-001).
 * Tanpa pemilih role dan tanpa login WhatsApp. Submit belum aktif:
 * autentikasi backend menyusul (lihat OpenAPI).
 */
export default function MasukPage() {
  return (
    <section className="mx-auto flex max-w-md flex-col gap-8 px-6 py-20 lg:px-10">
      <div className="flex flex-col items-center gap-3 text-center">
        <HashtagTitle prefix="#Masuk" suffix="Dipcor" size="lg" />
        <p className="font-body text-sm italic text-ink-muted">
          Satu akun untuk Member dan Management.
        </p>
      </div>
      <form className="flex flex-col gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="font-body text-sm font-bold italic text-ink">
            Email
          </span>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            className={inputClass}
            placeholder="nama@email.com"
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="font-body text-sm font-bold italic text-ink">
            Kata Sandi
          </span>
          <input
            type="password"
            name="password"
            required
            autoComplete="current-password"
            className={inputClass}
            placeholder="••••••••"
          />
        </label>
        <button
          type="submit"
          className="mt-2 inline-flex shrink-0 items-center justify-center rounded-pill bg-primary px-6 py-3 font-body text-base font-bold italic text-ink transition-colors hover:bg-primary-strong"
        >
          Masuk
        </button>
      </form>
      <div className="flex flex-col items-center gap-2 font-body text-sm italic text-ink-muted">
        <Link href="/reset-password" className="font-bold text-ink underline">
          Lupa kata sandi?
        </Link>
        <p>
          Belum punya akun?{" "}
          <Link href="/daftar" className="font-bold text-ink underline">
            Daftar sebagai Member
          </Link>
        </p>
      </div>
      <p className="text-center font-body text-xs italic text-ink-muted">
        Autentikasi backend belum aktif — formulir ini masih pratinjau
        (FR-001).
      </p>
    </section>
  );
}
