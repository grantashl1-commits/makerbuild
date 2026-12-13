import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icons";
import { Reveal, SplitReveal } from "@/components/motion/Reveal";
import { BlueprintFacts } from "@/components/projects/BlueprintFacts";
import { MaterialPalette } from "@/components/projects/MaterialPalette";
import { NextProject } from "@/components/projects/NextProject";
import { SpecSheet } from "@/components/projects/SpecSheet";
import { HorizontalRail } from "@/components/motion/Scroll";
import { PageHeader } from "@/components/sections/PageHeader";
import { ArrowLink, AwardTag, Eyebrow } from "@/components/ui/bits";
import { Fill } from "@/components/ui/Picture";
import { Video } from "@/components/ui/Video";
import { draftSpec } from "@/content/spec";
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
  const gallery = Array.from(new Map(project.gallery.flatMap((r) => r.images).map((m) => [m.src, m])).values());
  // The spec sheet shows once Maker Build has entered one. Preview builds show
  // the layout with its gaps, so it can be reviewed before the details arrive.
  const spec = project.spec ?? (process.env.VERCEL_ENV === "production" ? undefined : draftSpec(project));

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

      {/* Story */}
      <section className="gridlines px-gutter py-24 md:py-32">
        <div className="max-w-5xl space-y-8">
          {project.body.map((para, i) =>
            i === 0 ? (
              <SplitReveal key={i} as="p" className="text-[clamp(1.5rem,2.8vw,2.7rem)] font-light leading-[1.2] tracking-[-0.015em] text-paper">
                {para}
              </SplitReveal>
            ) : (
              <Reveal key={i}>
                <p className="max-w-2xl text-lg leading-relaxed text-mist md:ml-[30%]">{para}</p>
              </Reveal>
            )
          )}
        </div>
      </section>

      {/* Key facts as a drawing */}
      <section className="border-t border-line px-gutter py-20 md:py-28">
        <Eyebrow className="mb-12">The details</Eyebrow>
        <BlueprintFacts facts={project.facts} sizeM2={project.sizeM2} />
      </section>

      {project.materials?.length ? (
        <section className="woodgrain px-gutter py-20 md:py-28">
          <Eyebrow className="mb-12">Material palette</Eyebrow>
          <MaterialPalette materials={project.materials} />
        </section>
      ) : null}

      {/* Sideways gallery */}
      {gallery.length ? (
        <HorizontalRail
          header={
            <div className="flex items-end justify-between px-gutter">
              <div>
                <Eyebrow className="mb-4">Gallery</Eyebrow>
                <p className="display text-[clamp(2.2rem,4.5vw,4.5rem)] text-paper">
                  Inside <span className="concrete-text">{project.name}</span>
                </p>
              </div>
              <p className="label hidden text-stone md:block">{gallery.length} photos</p>
            </div>
          }
        >
          {gallery.map((m) => (
            <figure
              key={m.src}
              data-rail-card
              className="relative h-[52svh] shrink-0 snap-start overflow-hidden bg-ash max-lg:h-[60vw] lg:h-[58svh]"
              style={{ aspectRatio: `${m.width ?? 4} / ${m.height ?? 3}` }}
            >
              <div data-rail-media className="absolute inset-0">
                <Fill media={m} sizes="(min-width: 1024px) 60vw, 90vw" />
              </div>
            </figure>
          ))}
        </HorizontalRail>
      ) : null}

      {spec ? <SpecSheet name={project.name} spec={spec} draft={!project.spec} /> : null}

      {project.quote ? (
        <section className="bg-paper px-gutter py-24 text-ink md:py-36">
          <div className="mx-auto max-w-5xl">
            <Icon name="quote" size={48} strokeWidth={1} className="mb-8 text-cedar" />
            <SplitReveal as="blockquote" className="text-[clamp(1.6rem,3vw,3rem)] font-light leading-[1.22]">
              {project.quote}
            </SplitReveal>
            {project.quoteAuthor ? <p className="label mt-10 text-ink/70">{project.quoteAuthor}</p> : null}
          </div>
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

      {/* Next project grows out of a gable */}
      {next && next.slug !== project.slug ? <NextProject project={next} /> : null}

      <div className="px-gutter py-10">
        <ArrowLink href="/projects">All projects</ArrowLink>
      </div>
    </>
  );
}
