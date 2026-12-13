"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { Icon } from "@/components/icons";
import { Fill } from "@/components/ui/Picture";
import type { Award, Media, Project } from "@/content/types";
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";

type Filter = "all" | "new-build" | "renovation" | "awards";

/** Cover first, then the gallery, without repeats. */
function photosOf(p: Project): Media[] {
  const all = [p.cover, ...p.gallery.flatMap((r) => r.images)];
  return Array.from(new Map(all.map((m) => [m.src, m])).values());
}

// A tile is about a third of the screen wide, so small social-media copies
// look soft. Where a home has enough sharp photos, the grid shows only those
// (the project page still shows every photo).
const SHARP = 600;
function gridPhotosOf(p: Project): Media[] {
  const all = photosOf(p);
  const sharp = all.filter((m) => (m.width ?? SHARP) >= SHARP);
  return sharp.length >= 3 ? sharp : all;
}

/**
 * Every photo of every home in one grid, like an Instagram profile, grouped
 * home by home. Any tile opens its project. Only the first tile of each home
 * is a stop for the keyboard and screen readers, so a home is announced once.
 */
export function ProjectsGrid({ projects, awards }: { projects: Project[]; awards: Award[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const grid = useRef<HTMLDivElement>(null);

  const filters = useMemo(
    () =>
      (
        [
          { id: "all", label: "All", match: () => true },
          { id: "new-build", label: "New builds", match: (p: Project) => p.category === "new-build" },
          { id: "renovation", label: "Alterations + outdoor", match: (p: Project) => p.category === "renovation" },
          { id: "awards", label: "Award-winning", match: (p: Project) => p.awardIds.length > 0 },
        ] as { id: Filter; label: string; match: (p: Project) => boolean }[]
      ).map((f) => ({ ...f, count: projects.filter(f.match).length })),
    [projects]
  );

  const tiles = useMemo(() => {
    const match = filters.find((f) => f.id === filter)!.match;
    return projects.filter(match).flatMap((p) => {
      const photos = gridPhotosOf(p);
      const count = photosOf(p).length;
      const award = awards.find((a) => p.awardIds.includes(a.id));
      return photos.map((m, i) => ({ p, m, first: i === 0, count, award }));
    });
  }, [projects, awards, filters, filter]);

  // Tiles rise in a row at a time as they reach the screen.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const els = gsap.utils.toArray<HTMLElement>("[data-tile]");
      gsap.set(els, { opacity: 0, y: 40 });
      ScrollTrigger.batch(els, {
        start: "top 94%",
        once: true,
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 1, stagger: 0.07, ease: "expo.out", overwrite: true }),
      });
    },
    { scope: grid, dependencies: [filter], revertOnUpdate: true }
  );

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 px-gutter md:mb-10 md:flex-row md:items-end md:justify-between">
        <p className="label text-stone">
          {new Set(tiles.map((t) => t.p.slug)).size} homes / select any photo to see the project
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-3" role="group" aria-label="Filter projects">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              aria-pressed={filter === f.id}
              disabled={!f.count}
              className={`label flex items-baseline gap-2 pb-1 text-[0.78rem] transition-colors disabled:opacity-30 ${
                filter === f.id ? "border-b border-paper text-paper" : "border-b border-transparent text-stone hover:text-paper"
              }`}
            >
              {f.label}
              <sup className="text-[0.6rem] text-glow">{f.count}</sup>
            </button>
          ))}
        </div>
      </div>

      <div ref={grid} className="grid grid-cols-2 gap-1 px-gutter sm:grid-cols-3 md:gap-2">
        {tiles.map(({ p, m, first, count, award }) => (
          <Link
            key={`${p.slug}-${m.src}`}
            href={`/projects/${p.slug}`}
            data-tile
            tabIndex={first ? undefined : -1}
            aria-hidden={first ? undefined : true}
            aria-label={first ? `View project: ${p.name}, ${count} photos` : undefined}
            className="group relative block aspect-[4/5] overflow-hidden bg-ash outline-none focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-paper"
          >
            <Fill
              media={m}
              sizes="(min-width: 640px) 33vw, 50vw"
              className="transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04] group-focus-visible:scale-[1.04]"
            />
            {first ? (
              <span className="label absolute left-2 top-2 flex items-center gap-2 bg-ink/75 px-2.5 py-1.5 text-[0.6rem] text-paper backdrop-blur-sm md:left-3 md:top-3 md:text-[0.66rem]">
                {award ? <Icon name="award" size={12} className="text-glow" /> : null}
                {p.name}
                <span className="text-stone">{count}</span>
              </span>
            ) : null}
            <span className="pointer-events-none absolute inset-0 hidden flex-col justify-end bg-gradient-to-t from-ink/90 via-ink/35 to-ink/0 p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 sm:flex md:p-6">
              {award ? (
                <span className="label mb-3 flex items-center gap-2 text-[0.64rem] text-glow">
                  <Icon name="award" size={13} /> {award.year} {award.level}
                </span>
              ) : null}
              <span className="display text-[clamp(1.4rem,2.3vw,2.4rem)] leading-none text-paper">{p.name}</span>
              <span className="label mt-2 text-[0.64rem] text-mist">
                {p.location}
                {p.year ? ` / ${p.year}` : ""}
              </span>
              <span className="label mt-5 inline-flex w-fit items-center gap-3 border border-paper/60 px-4 py-2.5 text-[0.68rem] text-paper transition-colors duration-500 group-hover:bg-paper group-hover:text-ink">
                View project <Icon name="arrow" size={14} />
              </span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
