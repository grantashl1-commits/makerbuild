"use client";

import Link from "next/link";
import { useRef } from "react";
import { Icon } from "@/components/icons";
import { Fill } from "@/components/ui/Picture";
import type { Project } from "@/content/types";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { GABLE_SMALL, RECT } from "./gable";

/** The next home grows out of a gable window as you reach the end of the page. */
export function NextProject({ project }: { project: Project }) {
  const ref = useRef<HTMLAnchorElement>(null);
  useGSAP(
    () => {
      const root = ref.current!;
      if (prefersReducedMotion()) {
        gsap.set(root.querySelector("[data-next-media]"), { clipPath: RECT });
        return;
      }
      gsap
        .timeline({ scrollTrigger: { trigger: root, start: "top 85%", end: "bottom bottom", scrub: 0.6 } })
        .fromTo(root.querySelector("[data-next-media]"), { clipPath: GABLE_SMALL }, { clipPath: RECT, ease: "power2.inOut" }, 0)
        .fromTo(root.querySelector("[data-next-img]"), { scale: 1.3 }, { scale: 1, ease: "none" }, 0)
        .fromTo(root.querySelector("[data-next-title]"), { yPercent: 40, opacity: 0.2 }, { yPercent: 0, opacity: 1, ease: "none" }, 0.3);
    },
    { scope: ref }
  );
  return (
    <Link ref={ref} href={`/projects/${project.slug}`} className="group relative block h-[110svh] overflow-hidden bg-ink" data-cursor="Next">
      <div data-next-media className="absolute inset-0" style={{ clipPath: GABLE_SMALL }}>
        <div data-next-img className="absolute inset-0">
          <Fill media={project.cover} sizes="100vw" />
        </div>
        <div className="absolute inset-0 bg-ink/45 transition-colors duration-700 group-hover:bg-ink/25" />
      </div>
      <div className="sticky top-0 flex h-svh flex-col items-center justify-center px-gutter text-center">
        <p className="label mb-6 text-mist">Next project</p>
        <p data-next-title className="display text-[clamp(3.4rem,12vw,13rem)] text-paper">
          {project.name}
        </p>
        <p className="label mt-4 text-mist">{project.suburb ?? project.location}</p>
        <span className="mt-10 flex h-16 w-16 items-center justify-center rounded-full border border-paper/40 text-paper transition-colors duration-500 group-hover:bg-paper group-hover:text-ink">
          <Icon name="arrow" size={20} />
        </span>
      </div>
    </Link>
  );
}
