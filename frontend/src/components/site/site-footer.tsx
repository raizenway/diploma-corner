import Image from "next/image";
import Link from "next/link";
import { footer } from "@/lib/content";

/**
 * Matches the `Site Footer` component in UIUX/draft_v1.pen: about blurb,
 * Instagram handle, and Program / Komunitas link columns.
 */
export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-[1.2fr_1fr_1fr] lg:px-10">
        <div className="flex flex-col gap-4">
          <div className="relative h-40 w-40">
            <Image
              src="/brand/logo.png"
              alt="Diploma Corner"
              fill
              className="object-contain"
              sizes="1000px"
            />
          </div>
          <p className="max-w-sm font-body text-sm text-white/70">
            {footer.about}
          </p>
          <a
            href="https://instagram.com/diplomacorner"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-body text-sm font-semibold text-primary"
          >
            <Image
              src="/brand/ic-instagram.png"
              alt=""
              width={16}
              height={16}
              className="size-4"
            />
            @{footer.handle}
          </a>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-white/50">
            {footer.programHeading}
          </h3>
          {footer.programLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="font-body text-sm text-white/80 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-white/50">
            {footer.komunitasHeading}
          </h3>
          {footer.komunitasLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="font-body text-sm text-white/80 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10 px-6 py-5 text-center font-body text-xs text-white/50 lg:px-10">
        &copy; 2026 Diploma Corner &middot; {footer.tagline}
      </div>
    </footer>
  );
}
