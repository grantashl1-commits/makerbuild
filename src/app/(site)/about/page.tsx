import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { Reveal, ScrubWords, SplitReveal } from "@/components/motion/Reveal";
import { Marquee } from "@/components/motion/Scroll";
import { PageHeader } from "@/components/sections/PageHeader";
import { ArrowLink, Eyebrow } from "@/components/ui/bits";
import { Fill, Picture } from "@/components/ui/Picture";
import { WatchableVideo } from "@/components/ui/Video";
import { getCopy, getPhotoSet, getSettings, getTeam, getVideos } from "@/lib/cms";

export const metadata: Metadata = {
  title: "About",
  description: "Meet Aaron, Kyly and the Maker Build crew: a family-owned, award-winning building company in Kinloch.",
};

export default async function AboutPage() {
  const [copy, team, life, videos, settings] = await Promise.all([getCopy(), getTeam(), getPhotoSet("life"), getVideos(), getSettings()]);
  const owners = team.slice(0, 2);
  const crew = team;
  const library = life.find((m) => m.src.includes("fb65"));
  const league = life.find((m) => m.src.includes("fb60"));
  const offTools = life.filter((m) => m !== library && m !== league);

  return (
    <>
      <PageHeader
        eyebrow="About Maker Build"
        title={copy.about.title}
      />

      {/* Whole crew, shown uncropped at the photo's own proportions. */}
      <section className="px-gutter">
        <Reveal>
          <figure className="relative overflow-hidden bg-ash" style={{ aspectRatio: `${copy.about.teamBanner.width ?? 1608} / ${copy.about.teamBanner.height ?? 866}` }}>
            <Fill media={copy.about.teamBanner} sizes="100vw" priority />
          </figure>
        </Reveal>
      </section>

      {/* Story */}
      <section className="gridlines px-gutter py-24 md:py-36">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-6">
            <Eyebrow className="mb-8">Our story</Eyebrow>
            <ScrubWords className="text-[clamp(1.5rem,2.6vw,2.5rem)] font-light leading-[1.22] tracking-[-0.015em] text-paper">
              {copy.about.story[0]}
            </ScrubWords>
            <Reveal className="mt-8 space-y-6">
              {copy.about.story.slice(1).map((p) => (
                <p key={p} className="max-w-xl text-lg leading-relaxed text-mist">
                  {p}
                </p>
              ))}
            </Reveal>
          </div>
          <Reveal className="md:col-span-5 md:col-start-8">
            <figure data-reveal>
              <div className="relative aspect-square overflow-hidden bg-ash">
                <Fill media={copy.about.familyPhoto} sizes="(min-width: 768px) 40vw, 100vw" />
              </div>
              <figcaption className="mt-4 flex items-baseline justify-between gap-4">
                <p className="text-lg text-paper">{copy.about.familyCaption}</p>
                <p className="label text-stone">{owners.map((o) => o.name.split(" ")[0]).join(" + ")} / Owners</p>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Team */}
      <section className="border-t border-line px-gutter py-24 md:py-36">
        <div className="mb-16 grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Eyebrow className="mb-5">Meet our team</Eyebrow>
            <SplitReveal className="display text-[clamp(2.6rem,6vw,6rem)] text-paper">
              The crew behind <span className="concrete-text">every build</span>
            </SplitReveal>
          </div>
        </div>
        <div className="grid gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {crew.map((m) => (
            <Reveal key={m.name}>
              <article className="group">
                <div className="relative aspect-[4/5] overflow-hidden bg-ash">
                  <Fill
                    media={m.photo}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="grayscale transition-[filter,transform] duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04] group-hover:grayscale-0"
                  />
                </div>
                <div className="mt-6 flex items-baseline justify-between gap-4">
                  <h3 className="text-2xl font-light text-paper">{m.name}</h3>
                  <p className="label text-glow">{m.role}</p>
                </div>
                <details className="group/d mt-4 border-t border-line">
                  <summary className="label flex cursor-pointer list-none items-center justify-between py-4 text-mist transition-colors hover:text-paper [&::-webkit-details-marker]:hidden">
                    About {m.name.split(" ")[0]}
                    <Icon name="plus" size={16} className="transition-transform duration-500 group-open/d:rotate-45" />
                  </summary>
                  <p className="pb-4 leading-relaxed text-mist">{m.bio}</p>
                </details>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-line py-8" aria-hidden>
        <Marquee items={["Tools on: hard at work", "Tools off: time to enjoy"]} className="display text-[clamp(2.4rem,6vw,6rem)] text-paper/80" />
      </section>

      {/* Off the tools */}
      <section className="px-gutter py-24 md:py-36">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-[calc(var(--header-h)+2rem)]">
              <Eyebrow className="mb-5">Tools off</Eyebrow>
              <SplitReveal className="display text-[clamp(2.4rem,4.6vw,4.6rem)] text-paper">
                Summer Olympics, <span className="concrete-text">event one</span>
              </SplitReveal>
              <Reveal className="mt-6">
                <p className="text-lg text-mist">
                  Tools on, we work hard. Tools off, it&rsquo;s time to enjoy it: jumping out of planes, backing the junior league, summers at camp in Connecticut, and Kyly&rsquo;s legendary morning teas. Follow along on Facebook and Instagram.
                </p>
              </Reveal>
              <Reveal className="mt-8 flex flex-wrap gap-4">
                <a href={settings.facebook} target="_blank" rel="noreferrer" className="flex items-center gap-3 border border-line px-5 py-4 text-paper hover:border-paper">
                  <Icon name="facebook" size={20} />
                  <span className="label">Facebook</span>
                </a>
                <a href={settings.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-3 border border-line px-5 py-4 text-paper hover:border-paper">
                  <Icon name="instagram" size={20} />
                  <span className="label">Instagram</span>
                </a>
              </Reveal>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 md:col-span-8 md:grid-cols-3 md:gap-4">
            <div className="relative col-span-1 row-span-2 aspect-[9/16] overflow-hidden bg-ash">
              <WatchableVideo src={videos.skydive.src} poster={videos.skydive.poster} label={videos.skydive.caption} />
            </div>
            {offTools.slice(0, 8).map((m) => (
              <Reveal key={m.src}>
                <figure className="relative aspect-square overflow-hidden bg-ash">
                  <Fill media={m} sizes="(min-width: 768px) 22vw, 50vw" />
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Community */}
      {library || league ? (
        <section className="bg-paper px-gutter py-24 text-ink md:py-36">
          <div className="grid gap-12 md:grid-cols-12 md:items-center">
            <div className="md:col-span-5">
              <p className="label mb-5 text-cedar">Community</p>
              <SplitReveal className="display text-[clamp(2.4rem,4.6vw,4.6rem)]">
                Proud to back <span className="concrete-text-dark">Kinloch</span>
              </SplitReveal>
              <Reveal className="mt-6">
                <p className="text-lg leading-relaxed text-ink/70">
                  From the Kinloch Beach Library and Toy Shed to the local junior league team, we love supporting the place we live and build.
                </p>
              </Reveal>
            </div>
            <Reveal className="grid grid-cols-2 gap-4 md:col-span-6 md:col-start-7" stagger={0.12}>
              {[library, league].filter(Boolean).map((m) => (
                <figure key={m!.src} data-reveal>
                  <Picture media={m!} sizes="(min-width: 768px) 25vw, 50vw" />
                  <figcaption className="mt-3 text-sm text-ink/70">{m!.alt}</figcaption>
                </figure>
              ))}
            </Reveal>
          </div>
        </section>
      ) : null}

      {/* Careers */}
      <section className="concrete px-gutter py-24 md:py-32">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Eyebrow className="mb-5">Join our team</Eyebrow>
            <SplitReveal className="display text-[clamp(2.4rem,5vw,5rem)] text-paper">
              Qualified builder or keen apprentice?
            </SplitReveal>
          </div>
          <Reveal className="space-y-6 md:col-span-4 md:col-start-9">
            <p className="text-lg text-mist">We&rsquo;re always keen to hear from good people who take pride in their work. Flick us an email with a bit about you.</p>
            <a href={`mailto:${settings.email}?subject=Joining%20the%20Maker%20Build%20team`} className="label ulink inline-flex items-center gap-3 text-paper">
              <Icon name="mail" size={18} /> {settings.email}
            </a>
          </Reveal>
        </div>
        <Reveal className="mt-14">
          <ArrowLink href="/projects">See what we build</ArrowLink>
        </Reveal>
      </section>
    </>
  );
}
