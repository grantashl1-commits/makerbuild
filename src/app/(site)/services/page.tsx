import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { Reveal, SplitReveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Scroll";
import { PageHeader } from "@/components/sections/PageHeader";
import { BuildStory } from "@/components/sections/BuildStory";
import { ProcessStory } from "@/components/sections/ProcessStory";
import { ArrowLink, Eyebrow } from "@/components/ui/bits";
import { Fill } from "@/components/ui/Picture";
import { Video } from "@/components/ui/Video";
import { process } from "@/content/site";
import { getPhotoSet, getServices, getVideos } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Services",
  description: "Design + build new homes, renovations, alterations and additions by Maker Build, an award-winning builder in Kinloch and the wider Taupō area.",
};

export default async function ServicesPage() {
  const [services, videos, onSite] = await Promise.all([getServices(), getVideos(), getPhotoSet("onSite")]);

  return (
    <>
      <PageHeader
        eyebrow="Services"
        title={
          <>
            New or existing. <span className="concrete-text">One standard.</span>
          </>
        }
        intro="Whether you are starting on an empty section or changing the house you live in, you get the same LBP-qualified team, the same straight answers and the same attention to the finish."
        video={videos.onSite}
      />

      {services.map((s, i) => (
        <section key={s.slug} id={s.slug} className="scroll-mt-24 border-t border-line px-gutter py-24 md:py-36">
          <div className={`grid gap-12 md:grid-cols-12 md:items-stretch ${i % 2 ? "md:[direction:rtl]" : ""}`}>
            <Parallax className="aspect-[4/5] bg-ash md:col-span-6 md:aspect-auto md:min-h-[28rem] md:[direction:ltr]" amount={8}>
              <Fill media={s.image} sizes="(min-width: 768px) 50vw, 100vw" />
            </Parallax>
            <div className="md:col-span-5 md:col-start-8 md:[direction:ltr]">
              <div className="mb-8 flex items-center gap-5">
                <span className="label text-stone">{String(i + 1).padStart(2, "0")}</span>
                <Icon name={s.icon} size={48} strokeWidth={1.1} className="text-glow" />
              </div>
              <SplitReveal className="display text-[clamp(2.4rem,4.8vw,4.8rem)] text-paper">{s.title}</SplitReveal>
              <Reveal className="mt-6 space-y-6">
                <p className="font-[family-name:var(--font-cond)] text-2xl uppercase tracking-wide text-bone">{s.lede}</p>
                <p className="text-lg leading-relaxed text-mist">{s.body}</p>
              </Reveal>
              <Reveal className="mt-10" stagger={0.06}>
                <ul className="border-b border-line">
                  {s.points.map((pt) => (
                    <li key={pt} data-reveal className="flex items-center gap-4 border-t border-line py-4 text-paper">
                      <Icon name="peak" size={16} className="shrink-0 text-cedar" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>
      ))}

      <section className="woodgrain relative px-gutter py-28 md:py-36">
        <div className="mb-10 max-w-3xl">
          <Eyebrow className="mb-5">How we build</Eyebrow>
          <SplitReveal className="display text-[clamp(2.6rem,6vw,6rem)] text-paper">
            Four steps, <span className="concrete-text">clearly set out.</span>
          </SplitReveal>
        </div>
        <ProcessStory steps={process} />
      </section>

      {/* The build, drawn: set-out to moving in */}
      <BuildStory />

      {/* Time-lapse */}
      <section className="px-gutter py-24 md:py-36">
        <div className="mb-12 grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Eyebrow className="mb-5">On site</Eyebrow>
            <SplitReveal className="display text-[clamp(2.4rem,5vw,5rem)] text-paper">From slab to frame</SplitReveal>
          </div>
          <Reveal className="md:col-span-4 md:col-start-9">
            <p className="text-lg text-mist">Time-lapse footage from our Kinloch sites: the structure of a home, from slab to frame, in a few seconds.</p>
          </Reveal>
        </div>
        <Reveal className="grid gap-4 md:grid-cols-2" stagger={0.12}>
          {[videos.timelapseA, videos.timelapseB].map((v) => (
            <figure key={v.src} data-reveal>
              <div className="relative aspect-video overflow-hidden bg-ash">
                <Video src={v.src} poster={v.poster} label={v.caption} />
              </div>
              <figcaption className="label mt-4 text-stone">{v.caption}</figcaption>
            </figure>
          ))}
        </Reveal>
        <Reveal className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-6" stagger={0.05}>
          {onSite.map((m) => (
            <figure key={m.src} data-reveal className="relative aspect-square overflow-hidden bg-ash">
              <Fill media={m} sizes="(min-width: 768px) 17vw, 50vw" />
            </figure>
          ))}
        </Reveal>
        <Reveal className="mt-16">
          <ArrowLink href="/contact">Discuss your build</ArrowLink>
        </Reveal>
      </section>
    </>
  );
}
