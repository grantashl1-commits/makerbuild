"use client";

import Link from "next/link";
import { useRef } from "react";
import { Icon } from "@/components/icons";
import { Fill } from "@/components/ui/Picture";
import type { Award, Project } from "@/content/types";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { GABLE_SMALL, RECT } from "./gable";

/**
 * Home-by-home takeover. Each home enters as a small gable window that opens
 * to full screen as you scroll, its numbers counting up alongside; the next
 * home then slides over the top like stacked boards.
 */
export function ProjectScroll({ projects, awards }: { projects: Project[]; awards: Award[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const panels = gsap.utils.toArray<HTMLElement>("[data-takeover]");
      if (prefersReducedMotion()) {
        panels.forEach((p) => gsap.set(p.querySelector("[data-takeover-media]"), { clipPath: RECT }));
        return;
      }
      panels.forEach((panel, i) => {
        const media = panel.querySelector<HTMLElement>("[data-takeover-media]")!;
        const img = panel.querySelector<HTMLElement>("[data-takeover-img]")!;
        const copy = panel.querySelectorAll<HTMLElement>("[data-takeover-copy]");

        // Open the gable as the panel rises into view.
        gsap
          .timeline({ scrollTrigger: { trigger: panel, start: "top bottom", end: "top top", scrub: 0.6 } })
          .fromTo(media, { clipPath: GABLE_SMALL }, { clipPath: RECT, ease: "power2.inOut" }, 0)
          .fromTo(img, { scale: 1.35 }, { scale: 1.05, ease: "none" }, 0);

        // Copy and counters once it has landed.
        gsap.fromTo(copy, { opacity: 0, y: 40 }, {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: { trigger: panel, start: "top 35%", toggleActions: "play none none reverse" },
        });
        panel.querySelectorAll<HTMLElement>("[data-count]").forEach((n) => {
          const to = Number(n.dataset.count);
          const o = { v: Number(n.dataset.from ?? 0) };
          gsap.to(o, {
            v: to,
            duration: 1.6,
            ease: "power3.out",
            onUpdate: () => (n.textContent = Math.round(o.v).toString()),
            scrollTrigger: { trigger: panel, start: "top 35%", toggleActions: "play none none reset" },
          });
        });

        // As the next home slides over, this one sinks back.
        const next = panels[i + 1];
        if (next) {
          gsap.to(panel.querySelector("[data-takeover-inner]"), {
            scale: 0.9,
            opacity: 0.35,
            ease: "none",
            scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: true },
          });
        }
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref}>
      {projects.map((p, i) => {
        const own = awards.filter((a) => p.awardIds.includes(a.id));
        const year = p.year ? Number(p.year) : undefined;
        return (
          <section key={p.slug} data-takeover className="sticky top-0 h-svh overflow-hidden bg-ink" aria-label={p.name}>
            <div data-takeover-inner className="relative h-full w-full origin-top will-change-transform">
              <div data-takeover-media className="absolute inset-0 will-change-[clip-path]" style={{ clipPath: GABLE_SMALL }}>
                <div data-takeover-img className="absolute inset-0 will-change-transform">
                  <Fill media={p.hero} sizes="100vw" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-ink/40" />
              </div>

              <div className="relative flex h-full flex-col justify-between px-gutter pb-10 pt-[calc(var(--header-h)+2rem)]">
                <div data-takeover-copy className="flex items-start justify-between">
                  <p className="label text-mist">
                    {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                  </p>
                  <p className="label text-mist">{p.suburb ?? p.location}</p>
                </div>

                <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
                  <div className="lg:col-span-7">
                    {own.length ? (
                      <div data-takeover-copy className="mb-6 flex flex-wrap gap-2">
                        {own.map((a) => (
                          <span key={a.id} className="label inline-flex items-center gap-2 border border-glow/40 bg-ink/50 px-3 py-1.5 text-[0.68rem] text-glow backdrop-blur-sm">
                            <Icon name="award" size={14} /> {a.year} {a.level}
                          </span>
                        ))}
                      </div>
                    ) : null}
                    <h2 data-takeover-copy className="display text-[clamp(3.2rem,11vw,11rem)] text-paper">
                      {p.name}
                    </h2>
                    <p data-takeover-copy className="mt-5 max-w-xl text-lg text-bone/85">
                      {p.summary}
                    </p>
                  </div>

                  <div className="lg:col-span-5">
                    <dl data-takeover-copy className="grid grid-cols-3 border-t border-paper/25">
                      {year ? (
                        <div className="pt-4">
                          <dd className="display text-[clamp(2.2rem,4vw,4rem)] text-paper tabular-nums" data-count={year} data-from={year - 12}>
                            {year}
                          </dd>
                          <dt className="label mt-1 text-mist">Year</dt>
                        </div>
                      ) : null}
                      {p.sizeM2 ? (
                        <div className="pt-4">
                          <dd className="display text-[clamp(2.2rem,4vw,4rem)] text-paper tabular-nums">
                            <span data-count={p.sizeM2}>{p.sizeM2}</span>
                            <span className="text-[0.5em]">m²</span>
                          </dd>
                          <dt className="label mt-1 text-mist">Floor area</dt>
                        </div>
                      ) : null}
                      {own.length ? (
                        <div className="pt-4">
                          <dd className="display text-[clamp(2.2rem,4vw,4rem)] text-paper tabular-nums" data-count={own.length}>
                            {own.length}
                          </dd>
                          <dt className="label mt-1 text-mist">Awards</dt>
                        </div>
                      ) : null}
                    </dl>
                    <div data-takeover-copy className="mt-8">
                      <Link href={`/projects/${p.slug}`} className="group inline-flex items-center gap-4 text-paper" data-cursor="View">
                        <span className="label ulink pb-1 text-[0.85rem]">Explore the home</span>
                        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-paper/40 transition-colors duration-500 group-hover:bg-paper group-hover:text-ink">
                          <Icon name="arrow" size={16} />
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
