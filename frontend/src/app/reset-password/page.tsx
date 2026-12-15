import Link from "next/link";
import { HashtagTitle } from "@/components/site/hashtag-title";

const inputClass =
  "w-full rounded-2xl border-2 border-primary-soft bg-surface px-4 py-3 font-body text-sm text-ink outline-none focus:border-primary";

/**
 * Laman atur ulang kata sandi (FR-033): pengguna memasukkan email, lalu
 * tautan reset dikirim backend. Submit belum aktif — backend menyusul.
 */
export default function ResetPasswordPage() {
  return (
    <section className="mx-auto flex max-w-md flex-col gap-8 px-6 py-20 lg:px-10">
      <div className="flex flex-col items-center gap-3 text-center">
        <HashtagTitle prefix="#AturUlang" suffix="KataSandi" size="lg" />
        <p className="font-body text-sm italic text-ink-muted">
          Masukkan email akunmu, kami kirimkan tautan untuk mengatur ulang
          kata sandi.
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
        <button
          type="submit"
          className="mt-2 inline-flex shrink-0 items-center justify-center rounded-pill bg-primary px-6 py-3 font-body text-base font-bold italic text-ink transition-colors hover:bg-primary-strong"
        >
          Kirim Tautan Reset
        </button>
      </form>
      <p className="text-center font-body text-sm italic text-ink-muted">
        Ingat kata sandimu?{" "}
        <Link href="/masuk" className="font-bold text-ink underline">
          Kembali masuk
        </Link>
      </p>
      <p className="text-center font-body text-xs italic text-ink-muted">
        Alur reset belum aktif — backend menyusul (FR-033).
      </p>
    </section>
  );
}
