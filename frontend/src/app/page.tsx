import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import {
  agenda,
  agendaKicker,
  articlePreviews,
  documentation,
  hero,
  jobPreviews,
  joinSection,
  stats,
  testimonials,
} from "@/lib/content";
import { SiteButton } from "@/components/site/button";
import { RoleTag } from "@/components/site/role-tag";
import { HashtagTitle } from "@/components/site/hashtag-title";
import { StatItem } from "@/components/site/stat-item";
import { EventCard } from "@/components/site/event-card";

const outlineLinkClass =
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-pill border border-ink bg-transparent px-5 py-2.5 font-body text-sm font-bold italic text-ink transition-colors hover:bg-ink/5";

export default function BerandaPage() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-6 pb-20 pt-16 text-center lg:px-10 lg:pt-24">
        <div className="flex items-center gap-3">
          {hero.roleTags.map((label) => (
            <RoleTag key={label} label={label} className="text-sm" />
          ))}
        </div>
        <p className="font-body text-sm font-bold italic tracking-wide text-ink-muted">
          {hero.eyebrow}
        </p>
        <h1 className="max-w-4xl font-body text-4xl font-extrabold italic leading-tight text-ink md:text-5xl">
          {hero.headlineLine1}{" "}
          <span className="text-ink">{hero.hashtagPrefix}</span>
          <span className="text-primary">{hero.hashtagSuffix}</span>
        </h1>
        <p className="font-display text-lg font-medium text-ink-subtle">
          {hero.tagline}
        </p>
        <p className="max-w-2xl font-body text-base italic text-ink-muted">
          {hero.vision}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <SiteButton variant="primary">{hero.primaryCta}</SiteButton>
          <SiteButton variant="outline">{hero.secondaryCta}</SiteButton>
        </div>
      </section>

      {/* Statistik */}
      <section className="bg-ink">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-10 px-6 py-14 lg:justify-between lg:px-10">
          {stats.map((stat) => (
            <StatItem key={stat.label} {...stat} dark />
          ))}
        </div>
      </section>

      {/* Acara Mendatang */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="mb-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <HashtagTitle
              prefix={agendaKicker.prefix}
              suffix={agendaKicker.suffix}
              size="lg"
            />
            <p className="mt-4 max-w-xl font-body text-base text-ink-muted">
              {agendaKicker.lead}
            </p>
          </div>
          <Link href="/event" className={outlineLinkClass}>
            {agendaKicker.cta}
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {agenda.map((event) => (
            <EventCard key={event.title} event={event} />
          ))}
        </div>
      </section>

      {/* Dokumentasi */}
      <section className="relative overflow-hidden py-24">
        <Image
          src={documentation.background}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          priority={false}
        />
        <div className="absolute inset-0 bg-ink/[0.78]" />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-12 px-6 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <HashtagTitle prefix="#" suffix="Dokumentasi" size="lg" />
            <p className="max-w-xl font-body text-base text-white/80">
              {documentation.lead}
            </p>
            <SiteButton variant="outline-light" size="sm">
              {documentation.cta}
            </SiteButton>
          </div>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-3">
            {documentation.photos.map((photo) => (
              <figure
                key={photo.caption}
                className="flex flex-col items-center gap-3"
              >
                <div className="relative h-40 w-full overflow-hidden rounded-2xl border-4 border-white shadow-xl">
                  <Image
                    src={photo.src}
                    alt={photo.caption}
                    fill
                    sizes="(min-width: 768px) 33vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="rounded-2xl rounded-bl-[3px] bg-primary px-4 py-1.5 font-body text-xs font-bold italic text-white">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Testimoni (statis, FR-024) */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="mb-10">
          <HashtagTitle prefix="#" suffix="Testimoni" size="lg" />
          <p className="mt-4 max-w-xl font-body text-base text-ink-muted">
            Kata mereka yang pernah bertumbuh bareng Diploma Corner.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="flex flex-col gap-4 rounded-[18px] border-2 border-primary-soft bg-surface p-6"
            >
              <blockquote className="font-body text-base italic leading-relaxed text-ink">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <figcaption>
                <p className="font-body text-sm font-bold italic text-ink">
                  {testimonial.name}
                </p>
                <p className="font-body text-sm italic text-ink-muted">
                  {testimonial.role}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Peluang Karier Terbaru (pratinjau statis) */}
      <section className="bg-primary-soft/40 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <HashtagTitle prefix="#Peluang" suffix="Karier" size="lg" />
            <Link href="/lowongan" className={outlineLinkClass}>
              Lihat semua lowongan
              <ArrowUpRight className="size-4" />
            </Link>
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
                <h3 className="font-body text-xl font-bold italic leading-[1.25] text-ink">
                  {job.position}
                </h3>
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
        </div>
      </section>

      {/* Artikel Terbaru (pratinjau statis) */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="mb-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <HashtagTitle prefix="#Artikel" suffix="Terbaru" size="lg" />
          <Link href="/artikel" className={outlineLinkClass}>
            Lihat semua artikel
            <ArrowUpRight className="size-4" />
          </Link>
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
              <h3 className="font-body text-xl font-bold italic leading-[1.25] text-ink">
                {article.title}
              </h3>
              <p className="font-body text-sm italic leading-relaxed text-ink-muted">
                {article.excerpt}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Ajakan Bergabung */}
      <section className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 py-24 text-center lg:px-10">
        <p className="font-body text-sm font-bold italic tracking-[0.2em] text-ink-muted">
          {joinSection.kicker}
        </p>
        <h2 className="font-body text-3xl font-extrabold italic text-ink md:text-4xl">
          {joinSection.title}
        </h2>
        <p className="max-w-xl font-body text-base text-ink-muted">
          {joinSection.lead}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/daftar"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-pill bg-primary px-6 py-3 font-body text-base font-bold italic text-ink transition-colors hover:bg-primary-strong"
          >
            {joinSection.primaryCta}
            <ArrowUpRight className="size-[18px]" />
          </Link>
          <a
            href="https://instagram.com/diplomacorner"
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-pill border border-ink bg-transparent px-6 py-3 font-body text-base font-bold italic text-ink transition-colors hover:bg-ink/5"
          >
            <Image
              src="/brand/ic-instagram.png"
              alt=""
              width={18}
              height={18}
              className="size-[18px]"
            />
            {joinSection.instagramCta}
          </a>
        </div>
      </section>
    </>
  );
}
