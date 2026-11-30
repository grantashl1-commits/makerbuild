import type { Metadata } from "next";
import { Reveal, SplitReveal } from "@/components/motion/Reveal";
import { Marquee } from "@/components/motion/Scroll";
import { ProjectScroll } from "@/components/projects/ProjectScroll";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { PageHeader } from "@/components/sections/PageHeader";
import { Eyebrow, ProjectCard } from "@/components/ui/bits";
import { getAwards, getProjects } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Projects",
  description: "Award-winning new homes, renovations and additions by Maker Build across Kinloch and the wider Taupō area.",
};

export default async function ProjectsPage() {
  const [projects, awards] = await Promise.all([getProjects(), getAwards()]);
  const done = projects.filter((p) => p.status === "Completed");
  const next = projects.filter((p) => p.status !== "Completed");
  // The takeover leads with the strongest photography (featured first).
  const story = [...done].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));

  return (
    <>
      <PageHeader
        eyebrow="Selected work"
        title={
          <>
            Our <span className="concrete-text">homes</span>
          </>
        }
        intro="Architectural new builds, renovations and additions across Kinloch and the wider Taupō area. Each one built by our own crew, with a passion for perfect design and flawless finishes."
        aside={
          <p className="label text-stone">
            {done.length} completed / {next.length} coming soon / {awards.length} awards
          </p>
        }
      />

      <section className="pb-28 md:pb-36" aria-label="Browse projects">
        <ProjectsExplorer projects={projects} awards={awards} />
      </section>

      <section className="border-y border-line py-8" aria-hidden>
        <Marquee items={["Home by home", "Built in Kinloch + Taupō"]} className="display text-[clamp(2.4rem,6vw,6rem)] text-paper/80" />
      </section>

      <div className="px-gutter pb-6 pt-24">
        <Eyebrow className="mb-5">Home by home</Eyebrow>
        <SplitReveal className="display max-w-[16ch] text-[clamp(2.6rem,6vw,6rem)] text-paper">
          Scroll through <span className="concrete-text">every build</span>
        </SplitReveal>
      </div>
      <ProjectScroll projects={story} awards={awards} />

      {next.length ? (
        <section className="relative z-10 border-t border-line bg-ink px-gutter py-24">
          <Eyebrow className="mb-12">On the boards</Eyebrow>
          <div className="grid gap-10 md:grid-cols-3">
            {next.map((p) => (
              <Reveal key={p.slug}>
                <ProjectCard project={p} awards={awards} aspect="aspect-[4/3]" sizes="(min-width: 768px) 33vw, 100vw" />
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}
