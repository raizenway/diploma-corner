import Link from "next/link";
import { HashtagTitle } from "@/components/site/hashtag-title";

const inputClass =
  "w-full rounded-2xl border-2 border-primary-soft bg-surface px-4 py-3 font-body text-sm text-ink outline-none focus:border-primary";

const labelClass = "flex flex-col gap-1.5";
const labelTextClass = "font-body text-sm font-bold italic text-ink";

/**
 * Laman pendaftaran Member (FR-003). Semua field wajib sesuai SRS v0.5;
 * registrasi langsung aktif tanpa verifikasi WhatsApp pada versi ini.
 * Submit belum aktif — backend menyusul (lihat OpenAPI).
 */
export default function DaftarPage() {
  return (
    <section className="mx-auto flex max-w-lg flex-col gap-8 px-6 py-20 lg:px-10">
      <div className="flex flex-col items-center gap-3 text-center">
        <HashtagTitle prefix="#Gabung" suffix="Dipcor" size="lg" />
        <p className="font-body text-sm italic text-ink-muted">
          Gratis, untuk semua mahasiswa diploma. Akunmu langsung aktif setelah
          mendaftar.
        </p>
      </div>
      <form className="flex flex-col gap-4">
        <label className={labelClass}>
          <span className={labelTextClass}>Nama Lengkap</span>
          <input
            type="text"
            name="fullName"
            required
            autoComplete="name"
            className={inputClass}
            placeholder="Nama lengkapmu"
          />
        </label>
        <label className={labelClass}>
          <span className={labelTextClass}>Email</span>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            className={inputClass}
            placeholder="nama@email.com"
          />
        </label>
        <label className={labelClass}>
          <span className={labelTextClass}>Kata Sandi</span>
          <input
            type="password"
            name="password"
            required
            autoComplete="new-password"
            className={inputClass}
            placeholder="Minimal 8 karakter"
          />
        </label>
        <label className={labelClass}>
          <span className={labelTextClass}>Nomor WhatsApp</span>
          <input
            type="tel"
            name="whatsapp"
            required
            autoComplete="tel"
            className={inputClass}
            placeholder="08xxxxxxxxxx"
          />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={labelClass}>
            <span className={labelTextClass}>Kampus</span>
            <input
              type="text"
              name="campus"
              required
              className={inputClass}
              placeholder="Polban"
            />
          </label>
          <label className={labelClass}>
            <span className={labelTextClass}>Jurusan</span>
            <input
              type="text"
              name="major"
              required
              className={inputClass}
              placeholder="Teknik Informatika"
            />
          </label>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={labelClass}>
            <span className={labelTextClass}>Jenis Kelamin</span>
            <select name="gender" required className={inputClass} defaultValue="">
              <option value="" disabled>
                Pilih jenis kelamin
              </option>
              <option value="male">Laki-laki</option>
              <option value="female">Perempuan</option>
            </select>
          </label>
          <label className={labelClass}>
            <span className={labelTextClass}>Angkatan</span>
            <input
              type="number"
              name="batchYear"
              required
              min="2000"
              max="2100"
              className={inputClass}
              placeholder="2024"
            />
          </label>
        </div>
        <label className={labelClass}>
          <span className={labelTextClass}>Domisili</span>
          <input
            type="text"
            name="domicile"
            required
            className={inputClass}
            placeholder="Bandung"
          />
        </label>
        <button
          type="submit"
          className="mt-2 inline-flex shrink-0 items-center justify-center rounded-pill bg-primary px-6 py-3 font-body text-base font-bold italic text-ink transition-colors hover:bg-primary-strong"
        >
          Daftar Sekarang
        </button>
      </form>
      <p className="text-center font-body text-sm italic text-ink-muted">
        Sudah punya akun?{" "}
        <Link href="/masuk" className="font-bold text-ink underline">
          Masuk di sini
        </Link>
      </p>
      <p className="text-center font-body text-xs italic text-ink-muted">
        Pendaftaran belum aktif — backend menyusul (FR-003).
      </p>
    </section>
  );
}
