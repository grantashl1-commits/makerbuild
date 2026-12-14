import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { Reveal, SplitReveal } from "@/components/motion/Reveal";
import { Marquee } from "@/components/motion/Scroll";
import { PageHeader } from "@/components/sections/PageHeader";
import { ArrowLink, Eyebrow } from "@/components/ui/bits";
import { Fill } from "@/components/ui/Picture";
import { Video, WatchableVideo } from "@/components/ui/Video";
import { getAwards, getPhotoSet, getProjects, getVideos } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Awards",
  description:
    "Two Maker Build homes won Gold at the 2021 Registered Master Builders House of the Year, each with a category win and a place in the national Top 100.",
};

export default async function AwardsPage() {
  const [awards, projects, night, press, videos] = await Promise.all([
    getAwards(),
    getProjects(),
    getPhotoSet("awardNight"),
    getPhotoSet("press"),
    getVideos(),
  ]);
  const golds = awards.filter((a) => a.level === "Gold").length;
  const cats = awards.filter((a) => a.level === "Category Winner").length;
  const top100 = awards.filter((a) => a.level === "National Top 100").length;
  const byProject = projects.filter((p) => p.awardIds.length);

  return (
    <>
      <PageHeader
        eyebrow="Awards + recognition"
        title={
          <>
            Recognition, <span className="concrete-text">earned on site.</span>
          </>
        }
        intro="We build every home as though it will be judged. In 2021, two were: both won Gold at the Registered Master Builders House of the Year, both won their category, and both were named in the national Top 100."
        media={night[0]}
      />

      {/* Tally */}
      <section className="gridlines border-b border-line px-gutter py-24 md:py-32">
        <Reveal className="grid grid-cols-2 gap-y-14 md:grid-cols-4" stagger={0.1}>
          {[
            { n: awards.length, l: "Master Builders awards" },
            { n: golds, l: "Gold awards" },
            { n: cats, l: "Category wins" },
            { n: top100, l: "National Top 100" },
          ].map((s) => (
            <div key={s.l} data-reveal className="border-l border-line pl-6">
              <p className="display text-[clamp(4rem,9vw,8rem)] leading-none text-paper">{s.n}</p>
              <p className="label mt-4 text-mist">{s.l}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Award-winning homes */}
      {byProject.map((p, i) => {
        const own = awards.filter((a) => p.awardIds.includes(a.id));
        return (
          <section key={p.slug} className="px-gutter py-24 md:py-36">
            <div className={`grid gap-12 md:grid-cols-12 md:items-center ${i % 2 ? "md:[direction:rtl]" : ""}`}>
              <Link
                href={`/projects/${p.slug}`}
                className="group relative block aspect-[4/5] overflow-hidden bg-ash md:col-span-6 md:[direction:ltr]"
                data-cursor="View"
              >
                {p.heroVideo && i % 2 ? (
                  <Video src={p.heroVideo.src} poster={p.heroVideo.poster} label={p.heroVideo.caption} />
                ) : (
                  <Fill media={p.cover} sizes="(min-width: 768px) 50vw, 100vw" className="transition-transform duration-[1.6s] ease-[var(--ease-out-expo)] group-hover:scale-105" />
                )}
              </Link>
              <div className="md:col-span-5 md:col-start-8 md:[direction:ltr]">
                <Eyebrow className="mb-6">
                  {own[0]?.year} / {p.location}
                </Eyebrow>
                <SplitReveal className="display text-[clamp(2.6rem,6vw,6rem)] text-paper">{p.name}</SplitReveal>
                <Reveal className="mt-6">
                  <p className="text-lg leading-relaxed text-mist">{p.summary}</p>
                </Reveal>
                <Reveal className="mt-10" stagger={0.08}>
                  <ul className="border-b border-line">
                    {own.map((a) => (
                      <li key={a.id} data-reveal className="flex items-start gap-4 border-t border-line py-5">
                        <Icon name="award" size={22} className="mt-0.5 shrink-0 text-glow" />
                        <div>
                          <p className="text-xl text-paper">{a.level}</p>
                          <p className="text-mist">{[a.category, a.region].filter(Boolean).join(" / ")}</p>
                          <p className="label mt-2 text-stone">{a.programme}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </Reveal>
                <Reveal className="mt-10">
                  <ArrowLink href={`/projects/${p.slug}`}>View the home</ArrowLink>
                </Reveal>
              </div>
            </div>
          </section>
        );
      })}

      <section className="border-y border-line py-8" aria-hidden>
        <Marquee items={["House of the Year 2021", "Gold"]} className="display text-[clamp(2.4rem,6vw,6rem)] text-paper/80" />
      </section>

      {/* The night */}
      <section className="px-gutter py-24 md:py-36">
        <div className="mb-14 grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Eyebrow className="mb-5">Awards night</Eyebrow>
            <SplitReveal className="display text-[clamp(2.4rem,5vw,5rem)] text-paper">
              A night for <span className="concrete-text">the whole team</span>
            </SplitReveal>
          </div>
          <Reveal className="md:col-span-4 md:col-start-9">
            <p className="text-lg text-mist">The team at the 2021 Registered Master Builders House of the Year awards for the Bay of Plenty &amp; Central Plateau region. Each award belongs to everyone who worked on those two builds, so we celebrated them together.</p>
          </Reveal>
        </div>
        <Reveal className="grid grid-cols-2 gap-3 md:grid-cols-6 md:gap-4" stagger={0.06}>
          <div data-reveal className="relative col-span-2 row-span-2 aspect-square overflow-hidden bg-ash md:col-span-3">
            <WatchableVideo src={videos.awardHome.src} poster={videos.awardHome.poster} label={videos.awardHome.caption} />
          </div>
          {night.slice(1).map((m) => (
            <figure key={m.src} data-reveal className="relative aspect-square overflow-hidden bg-ash md:col-span-1 [&:nth-child(n+4)]:md:col-span-1">
              <Fill media={m} sizes="(min-width: 768px) 17vw, 50vw" />
            </figure>
          ))}
        </Reveal>
      </section>

      {/* Press */}
      <section className="bg-paper px-gutter py-24 text-ink md:py-36">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="label mb-5 text-cedar">In print</p>
            <SplitReveal className="display max-w-[14ch] text-[clamp(2.4rem,5vw,5rem)]">As featured in</SplitReveal>
          </div>
          <p className="max-w-sm text-ink/70">
            House of the Year: <span className="concrete-text-dark text-xl">Inspiring Homes</span> and <span className="concrete-text-dark text-xl">UNO</span> magazine.
          </p>
        </div>
        <Reveal className="grid grid-cols-2 gap-4 md:grid-cols-4" stagger={0.08}>
          {press.map((m) => (
            <figure key={m.src} data-reveal>
              <div className="relative aspect-square overflow-hidden bg-bone">
                <Fill media={m} sizes="(min-width: 768px) 25vw, 50vw" />
              </div>
              <figcaption className="mt-3 text-sm text-ink/70">{m.alt}</figcaption>
            </figure>
          ))}
        </Reveal>
      </section>
    </>
  );
}
