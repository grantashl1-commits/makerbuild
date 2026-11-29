import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/icons";
import { Fill } from "@/components/ui/Picture";
import type { Award, Project } from "@/content/types";

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`label flex items-center gap-3 text-glow ${className}`}>
      <svg viewBox="0 0 24 24" className="h-2.5 w-2.5" fill="currentColor" aria-hidden>
        <path d="M12 3l9.5 17h-19z" />
      </svg>
      {children}
    </p>
  );
}

export function ArrowLink({ href, children, className = "", light = false }: { href: string; children: ReactNode; className?: string; light?: boolean }) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-4 ${light ? "text-ink" : "text-paper"} ${className}`}>
      <span className="label ulink pb-1 text-[0.85rem]">{children}</span>
      <span
        className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-500 ${
          light ? "border-ink/25 group-hover:border-ink group-hover:bg-ink group-hover:text-paper" : "border-paper/30 group-hover:border-paper group-hover:bg-paper group-hover:text-ink"
        }`}
      >
        <Icon name="arrow" size={16} />
      </span>
    </Link>
  );
}

export function AwardTag({ award, className = "" }: { award: Award; className?: string }) {
  return (
    <span className={`label inline-flex items-center gap-2 border border-glow/40 px-3 py-1.5 text-[0.68rem] text-glow ${className}`}>
      <Icon name="award" size={14} />
      {award.year} {award.level}
      {award.category && award.level !== "National Top 100" ? <span className="text-mist">/ {award.category}</span> : null}
    </span>
  );
}

export function ProjectCard({
  project,
  awards,
  className = "",
  sizes = "(min-width: 1024px) 40vw, 85vw",
  aspect = "aspect-[4/5]",
  index,
}: {
  project: Project;
  awards: Award[];
  className?: string;
  sizes?: string;
  aspect?: string;
  index?: number;
}) {
  const top = awards.find((a) => project.awardIds.includes(a.id) && a.level === "Gold") ?? awards.find((a) => project.awardIds.includes(a.id));
  return (
    <Link href={`/projects/${project.slug}`} className={`group block ${className}`} data-cursor="View" data-rail-card>
      <div className={`relative overflow-hidden bg-ash ${aspect}`}>
        <div data-rail-media className="absolute inset-0">
          <Fill
            media={project.cover}
            sizes={sizes}
            className="transition-transform duration-[1.6s] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-100" />
        {top ? (
          <span className="label absolute left-4 top-4 flex items-center gap-2 bg-ink/70 px-3 py-2 text-[0.66rem] text-glow backdrop-blur-sm">
            <Icon name="award" size={14} />
            {top.year} {top.level}
          </span>
        ) : project.status !== "Completed" ? (
          <span className="label absolute left-4 top-4 bg-paper px-3 py-2 text-[0.66rem] text-ink">{project.status}</span>
        ) : null}
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <h3 className="text-[clamp(1.4rem,2.2vw,2rem)] font-light leading-tight tracking-tight text-paper">{project.name}</h3>
          <p className="label mt-2 text-stone">
            {project.location}
            {project.year ? ` / ${project.year}` : ""}
          </p>
        </div>
        {typeof index === "number" ? <span className="label pt-2 text-stone">{String(index + 1).padStart(2, "0")}</span> : null}
      </div>
    </Link>
  );
}
