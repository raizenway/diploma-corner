import Image from "next/image";
import { MessageCircle } from "lucide-react";
import {
  agenda,
  agendaKicker,
  documentation,
  hero,
  joinSection,
  routines,
  stats,
} from "@/lib/content";
import { SiteButton } from "@/components/site/button";
import { RoleTag } from "@/components/site/role-tag";
import { HashtagTitle } from "@/components/site/hashtag-title";
import { StatItem } from "@/components/site/stat-item";
import { EventCard } from "@/components/site/event-card";
import { RoutineCard } from "@/components/site/routine-card";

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
      <section className="border-y border-border bg-primary-soft/40">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-10 px-6 py-14 lg:justify-between lg:px-10">
          {stats.map((stat) => (
            <StatItem key={stat.label} {...stat} />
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
              episode={agendaKicker.month}
              size="lg"
            />
            <p className="mt-4 max-w-xl font-body text-base text-ink-muted">
              {agendaKicker.lead}
            </p>
          </div>
          <SiteButton variant="outline" size="sm">
            {agendaKicker.cta}
          </SiteButton>
        </div>
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {agenda.map((event) => (
            <EventCard key={event.title} event={event} />
          ))}
        </div>
      </section>

      {/* Weekly Routine (teaser) */}
      <section className="bg-ink/[0.03] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <h2 className="mb-10 font-body text-2xl font-extrabold italic text-ink md:text-3xl">
            Weekly Routine
          </h2>
          <div className="flex flex-wrap justify-center gap-8">
            {routines.map((program) => (
              <RoutineCard key={program.suffix} program={program} />
            ))}
          </div>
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
          <SiteButton variant="primary" icon={false}>
            <MessageCircle className="size-[18px]" />
            {joinSection.whatsappCta}
          </SiteButton>
          <SiteButton variant="outline" icon={false}>
            <Image
              src="/brand/ic-instagram.png"
              alt=""
              width={18}
              height={18}
              className="size-[18px]"
            />
            {joinSection.instagramCta}
          </SiteButton>
        </div>
      </section>
    </>
  );
}
