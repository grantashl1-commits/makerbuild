import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { Marquee } from "@/components/motion/Scroll";
import { PageHeader } from "@/components/sections/PageHeader";
import { ProjectCard } from "@/components/ui/bits";
import { getAwards, getProjects } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Projects",
  description: "Award-winning new homes, renovations and additions by Maker Build across Kinloch and the wider Taupō district.",
};

export default async function ProjectsPage() {
  const [projects, awards] = await Promise.all([getProjects(), getAwards()]);
  const done = projects.filter((p) => p.status === "Completed");
  const next = projects.filter((p) => p.status !== "Completed");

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

      <section className="gridlines px-gutter pb-28 md:pb-40">
        <div className="grid gap-x-[clamp(1rem,4vw,4rem)] gap-y-20 md:grid-cols-2">
          {done.map((p, i) => (
            <Reveal key={p.slug} className={i % 2 === 1 ? "md:mt-40" : ""}>
              <ProjectCard
                project={p}
                awards={awards}
                index={i}
                aspect={i % 3 === 0 ? "aspect-[4/5]" : "aspect-[5/4]"}
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            </Reveal>
          ))}
        </div>
      </section>

      {next.length ? (
        <section className="border-t border-line px-gutter py-24">
          <p className="label mb-12 text-glow">On the boards</p>
          <div className="grid gap-10 md:grid-cols-3">
            {next.map((p) => (
              <Reveal key={p.slug}>
                <ProjectCard project={p} awards={awards} aspect="aspect-[4/3]" sizes="(min-width: 768px) 33vw, 100vw" />
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      <section className="border-y border-line py-8" aria-label="Locations">
        <Marquee items={["Built in Kinloch", "Serving the wider Taupō area"]} className="display text-[clamp(2.2rem,5vw,5rem)] text-paper/80" speed={30} />
      </section>
    </>
  );
}
