import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icons";
import { Reveal, SplitReveal } from "@/components/motion/Reveal";
import { Gallery } from "@/components/sections/Gallery";
import { PageHeader } from "@/components/sections/PageHeader";
import { ArrowLink, AwardTag, Eyebrow } from "@/components/ui/bits";
import { Fill } from "@/components/ui/Picture";
import { Video } from "@/components/ui/Video";
import { getAwards, getProject, getProjects } from "@/lib/cms";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProject(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.summary,
    openGraph: { images: [{ url: p.cover.src }] },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const [project, projects, awards] = await Promise.all([getProject(slug), getProjects(), getAwards()]);
  if (!project) notFound();

  const own = awards.filter((a) => project.awardIds.includes(a.id));
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <>
      <PageHeader
        eyebrow={`${project.type} / ${project.location}`}
        title={project.name}
        intro={project.summary}
        media={project.hero}
        video={project.heroVideo}
        aside={
          own.length ? (
            <div className="flex flex-wrap gap-2">
              {own.map((a) => (
                <AwardTag key={a.id} award={a} />
              ))}
            </div>
          ) : (
            <p className="label text-stone">{project.status}</p>
          )
        }
      />

      {/* Facts + story */}
      <section className="gridlines px-gutter py-24 md:py-36">
        <div className="grid gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-4" stagger={0.06}>
            <dl className="border-b border-line">
              {project.facts.map((f) => (
                <div key={f.label} data-reveal className="flex justify-between gap-6 border-t border-line py-4">
                  <dt className="label text-stone">{f.label}</dt>
                  <dd className="text-right text-paper">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <div className="space-y-8 md:col-span-7 md:col-start-6">
            {project.body.map((para, i) =>
              i === 0 ? (
                <SplitReveal key={i} as="p" className="text-[clamp(1.5rem,2.6vw,2.5rem)] font-light leading-[1.2] tracking-[-0.015em] text-paper">
                  {para}
                </SplitReveal>
              ) : (
                <Reveal key={i}>
                  <p className="max-w-2xl text-lg leading-relaxed text-mist">{para}</p>
                </Reveal>
              )
            )}
          </div>
        </div>
      </section>

      {project.gallery.length ? (
        <section className="pb-24 md:pb-36" aria-label={`${project.name} gallery`}>
          <Gallery rows={project.gallery} />
        </section>
      ) : null}

      {project.video && project.video.src !== project.heroVideo?.src ? (
        <section className="px-gutter pb-24 md:pb-36">
          <Eyebrow className="mb-8">Walk through</Eyebrow>
          <div className="relative aspect-video overflow-hidden bg-ash">
            <Video src={project.video.src} poster={project.video.poster} label={project.video.caption} />
          </div>
        </section>
      ) : null}

      {own.length ? (
        <section className="concrete px-gutter py-24 md:py-32">
          <div className="grid gap-12 md:grid-cols-12 md:items-center">
            <div className="md:col-span-5">
              <Icon name="award" size={56} strokeWidth={1} className="mb-8 text-glow" />
              <SplitReveal className="display text-[clamp(2.2rem,4.4vw,4.4rem)] text-paper">
                Recognised by Registered Master Builders
              </SplitReveal>
            </div>
            <Reveal className="md:col-span-6 md:col-start-7" stagger={0.08}>
              <ul className="border-b border-line">
                {own.map((a) => (
                  <li key={a.id} data-reveal className="grid grid-cols-[4rem_1fr] gap-4 border-t border-line py-5">
                    <span className="label text-glow">{a.year}</span>
                    <div>
                      <p className="text-xl text-paper">{a.level}</p>
                      <p className="text-mist">
                        {[a.category, a.region].filter(Boolean).join(" / ")}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>
      ) : null}

      {/* Next project */}
      {next && next.slug !== project.slug ? (
        <Link href={`/projects/${next.slug}`} className="group relative block h-[80svh] min-h-[480px] overflow-hidden" data-cursor="Next">
          <Fill media={next.cover} sizes="100vw" className="scale-105 transition-transform duration-[2s] ease-[var(--ease-out-expo)] group-hover:scale-100" />
          <div className="absolute inset-0 bg-ink/55 transition-colors duration-700 group-hover:bg-ink/35" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-gutter text-center">
            <p className="label mb-6 text-mist">Next project</p>
            <p className="display text-[clamp(3rem,10vw,10rem)] text-paper">{next.name}</p>
            <span className="mt-8 flex h-14 w-14 items-center justify-center rounded-full border border-paper/40 text-paper transition-colors duration-500 group-hover:bg-paper group-hover:text-ink">
              <Icon name="arrow" size={20} />
            </span>
          </div>
        </Link>
      ) : null}

      <div className="px-gutter py-10">
        <ArrowLink href="/projects">All projects</ArrowLink>
      </div>
    </>
  );
}
