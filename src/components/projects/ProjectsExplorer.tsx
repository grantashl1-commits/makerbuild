"use client";

import { useMemo, useRef, useState } from "react";
import type { Award, Project } from "@/content/types";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { GableIndex } from "./GableIndex";
import { ProjectsGallery } from "./ProjectsGallery";
import { ProjectsMap } from "./ProjectsMap";

type View = "index" | "gallery" | "map";
type Filter = "all" | "new-build" | "renovation" | "awards";

const VIEWS: { id: View; label: string }[] = [
  { id: "index", label: "Index" },
  { id: "gallery", label: "Gallery" },
  { id: "map", label: "Map" },
];

export function ProjectsExplorer({ projects, awards }: { projects: Project[]; awards: Award[] }) {
  const [view, setView] = useState<View>("index");
  const [filter, setFilter] = useState<Filter>("all");
  const stage = useRef<HTMLDivElement>(null);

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
  const shown = projects.filter(filters.find((f) => f.id === filter)!.match);

  // Each change wipes the stage in from below.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(stage.current, { clipPath: "inset(12% 0% 0% 0%)", opacity: 0, y: 30 }, { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, y: 0, duration: 1, ease: "expo.out" });
    },
    { dependencies: [view, filter] }
  );

  return (
    <div>
      <div className="mb-10 flex flex-col gap-6 px-gutter md:flex-row md:items-end md:justify-between">
        <div role="tablist" aria-label="Project view" className="flex gap-1 border border-line p-1">
          {VIEWS.map((v) => (
            <button
              key={v.id}
              role="tab"
              aria-selected={view === v.id}
              onClick={() => setView(v.id)}
              className={`label px-5 py-3 text-[0.78rem] transition-colors duration-500 ${view === v.id ? "bg-paper text-ink" : "text-mist hover:text-paper"}`}
            >
              {v.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3" aria-label="Filter projects">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              aria-pressed={filter === f.id}
              disabled={!f.count}
              className={`label group flex items-baseline gap-2 pb-1 text-[0.78rem] transition-colors disabled:opacity-30 ${
                filter === f.id ? "border-b border-paper text-paper" : "border-b border-transparent text-stone hover:text-paper"
              }`}
            >
              {f.label}
              <sup className="text-[0.6rem] text-glow">{f.count}</sup>
            </button>
          ))}
        </div>
      </div>

      <div ref={stage} key={`${view}-${filter}`}>
        {view === "index" ? (
          <div className="px-gutter">
            <GableIndex projects={shown} awards={awards} />
          </div>
        ) : view === "gallery" ? (
          <ProjectsGallery projects={shown} />
        ) : (
          <div className="px-gutter">
            <ProjectsMap projects={shown} />
          </div>
        )}
      </div>
    </div>
  );
}
