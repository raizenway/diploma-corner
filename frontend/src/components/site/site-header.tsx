import Image from "next/image";
import Link from "next/link";
import { nav } from "@/lib/content";

/**
 * Matches the `Site Header` component in UIUX/draft_v1.pen: logo + nav
 * links, tagline, and a "Masuk" CTA.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-canvas/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 lg:px-10">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/brand/logo-landscape.png"
            alt="Diploma Corner"
            width={160}
            height={40}
            className="h-9 w-auto"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-body text-sm font-semibold text-ink-muted transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <span className="hidden font-display text-sm font-medium text-ink-subtle lg:inline">
            One Purpose, Zero Fear
          </span>
          <Link
            href="/masuk"
            className="inline-flex shrink-0 items-center justify-center rounded-pill bg-ink px-5 py-2.5 font-body text-sm font-bold italic text-white transition-colors hover:bg-ink/90"
          >
            Masuk
          </Link>
        </div>
      </div>
    </header>
  );
}
