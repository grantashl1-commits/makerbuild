import Link from "next/link";
import { Icon } from "@/components/icons";
import { Reveal, ScrubWords, SplitReveal } from "@/components/motion/Reveal";
import { HorizontalRail, Marquee, ZoomScene } from "@/components/motion/Scroll";
import { HomeHero } from "@/components/sections/HomeHero";
import { BuildStory } from "@/components/sections/BuildStory";
import { ProcessStory } from "@/components/sections/ProcessStory";
import { ArrowLink, AwardTag, Eyebrow, ProjectCard } from "@/components/ui/bits";
import { Fill } from "@/components/ui/Picture";
import { WatchableVideo } from "@/components/ui/Video";
import { process } from "@/content/site";
import { getSocialFeed } from "@/lib/social";
import { getAwards, getCopy, getPhotoSet, getProjects, getServices, getSettings, getTestimonials, getVideos } from "@/lib/cms";

export default async function Home() {
  const [copy, projects, awards, services, testimonials, videos, settings, feed, awardNight] = await Promise.all([
    getCopy(),
    getProjects(),
    getAwards(),
    getServices(),
    getTestimonials(),
    getVideos(),
    getSettings(),
    getSocialFeed(10),
    getPhotoSet("awardNight"),
  ]);
  const home = copy.home;
  const lacebark = projects.find((p) => p.slug === "lacebark") ?? projects[0];
  const lacebarkAwards = awards.filter((a) => lacebark.awardIds.includes(a.id));
  const quote = testimonials[0];

  return (
    <>
      <HomeHero video={videos.homeHero} credit={{ label: "Now showing: The Fairways Showhome, 2021 Gold", href: "/projects/the-fairways" }} eyebrow={home.heroEyebrow} title={home.heroTitle} sub={home.heroSub} />

      {/* Intro statement */}
      <section className="gridlines relative px-gutter py-28 md:py-44">
        <div className="grid gap-10 md:grid-cols-4">
          <Reveal className="md:col-span-1">
            <Eyebrow>Who we are</Eyebrow>
          </Reveal>
          <div className="md:col-span-3">
            <ScrubWords className="text-[clamp(1.6rem,3.3vw,3.4rem)] font-light leading-[1.18] tracking-[-0.02em] text-paper">
              {home.intro}
            </ScrubWords>
            <Reveal className="mt-14">
              <ArrowLink href="/about">Meet the team</ArrowLink>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Banner */}
      <section className="border-y border-line py-7 md:py-10" aria-label="Services">
        <Marquee items={home.marquee} className="display text-[clamp(2.4rem,6.5vw,6.5rem)] text-paper" />
      </section>

      {/* Zoom scene: featured award-winning home */}
      <ZoomScene
        media={<Fill media={lacebark.cover} sizes="100vw" />}
        before={
          <>
            <Eyebrow>Featured home</Eyebrow>
            <p className="display max-w-[16ch] text-[clamp(2.2rem,5vw,5rem)] text-paper">
              Designed for the landscape. <span className="concrete-text">Built for a lifetime.</span>
            </p>
          </>
        }
        after={
          <div className="flex w-full flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-6 flex flex-wrap gap-2">
                {lacebarkAwards.map((a) => (
                  <AwardTag key={a.id} award={a} className="bg-ink/50 backdrop-blur-sm" />
                ))}
              </div>
              <h2 className="display text-[clamp(3rem,9vw,9rem)] text-paper">{lacebark.name}</h2>
              <p className="mt-4 max-w-lg text-lg text-bone/85">{lacebark.summary}</p>
            </div>
            <ArrowLink href={`/projects/${lacebark.slug}`}>View project</ArrowLink>
          </div>
        }
      />

      {/* Projects rail */}
      <HorizontalRail
        className="bg-ink"
        header={
          <div className="flex items-end justify-between gap-6 px-gutter">
            <div>
              <Eyebrow className="mb-5">Selected work</Eyebrow>
              <SplitReveal className="display text-[clamp(2.6rem,6vw,6rem)] text-paper">
                Our <span className="concrete-text">homes</span>
              </SplitReveal>
            </div>
            <ArrowLink href="/projects" className="hidden md:inline-flex">
              All projects
            </ArrowLink>
          </div>
        }
      >
        {projects.map((p, i) => (
          <ProjectCard
            key={p.slug}
            project={p}
            awards={awards}
            index={i}
            className="w-[78vw] shrink-0 snap-start sm:w-[52vw] lg:w-[min(34vw,42svh)]"
            aspect={i % 2 ? "aspect-[4/5] lg:aspect-[5/6]" : "aspect-[4/5] lg:aspect-[4/5]"}
          />
        ))}
        <Link
          href="/projects"
          className="group flex w-[60vw] shrink-0 snap-start flex-col items-center justify-center gap-6 border border-line text-paper transition-colors duration-700 hover:bg-paper hover:text-ink sm:w-[36vw] lg:w-[22vw]"
        >
          <Icon name="arrowUpRight" size={40} strokeWidth={1} className="transition-transform duration-700 group-hover:-translate-y-1 group-hover:translate-x-1" />
          <span className="label">View all projects</span>
        </Link>
      </HorizontalRail>

      {/* Awards */}
      <section className="concrete relative overflow-hidden px-gutter py-28 md:py-40">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow className="mb-8">Awards</Eyebrow>
            <Reveal>
              <p className="display text-[clamp(7rem,20vw,17rem)] leading-[0.8] text-paper" data-reveal>
                {awards.length}
              </p>
              <p className="label mt-4 text-mist" data-reveal>
                Registered Master Builders awards
              </p>
            </Reveal>
            <SplitReveal className="display mt-14 max-w-[14ch] text-[clamp(2rem,3.6vw,3.6rem)] text-paper">
              {home.awardsTitle}
            </SplitReveal>
            <Reveal className="mt-8 max-w-md text-lg leading-relaxed text-mist">
              <p>{home.awardsBody}</p>
            </Reveal>
            <Reveal className="mt-10">
              <ArrowLink href="/awards">Our awards</ArrowLink>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal stagger={0.1}>
              <ul className="border-b border-line">
                {awards.map((a) => (
                  <li key={a.id} data-reveal className="grid grid-cols-[4.5rem_1fr] gap-4 border-t border-line py-6 md:grid-cols-[6rem_1fr_auto] md:items-center">
                    <span className="label text-glow">{a.year}</span>
                    <div>
                      <p className="text-xl text-paper md:text-2xl">{a.level}</p>
                      <p className="mt-1 text-mist">{a.category ?? a.region}</p>
                    </div>
                    {a.projectSlug ? (
                      <Link href={`/projects/${a.projectSlug}`} className="label ulink col-start-2 w-fit text-paper md:col-start-auto">
                        {a.projectName}
                      </Link>
                    ) : (
                      <span className="label col-start-2 text-paper md:col-start-auto">{a.projectName}</span>
                    )}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-14 grid gap-4 sm:grid-cols-5">
              <div data-reveal className="relative aspect-square overflow-hidden bg-ash sm:col-span-3">
                <WatchableVideo src={videos.awardHome.src} poster={videos.awardHome.poster} label={videos.awardHome.caption} />
                <p className="label pointer-events-none absolute bottom-4 left-4 bg-ink/70 px-3 py-2 text-[0.66rem] text-bone backdrop-blur-sm">
                  {videos.awardHome.caption}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:col-span-2 sm:grid-cols-1">
                {awardNight.slice(0, 2).map((m) => (
                  <div key={m.src} data-reveal className="relative aspect-square overflow-hidden bg-ash">
                    <Fill media={m} sizes="(min-width: 640px) 25vw, 50vw" />
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="px-gutter py-28 md:py-40">
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Eyebrow className="mb-5">Services</Eyebrow>
            <SplitReveal className="display max-w-[14ch] text-[clamp(2.6rem,6vw,6rem)] text-paper">
              Build new, <span className="concrete-text">or make it new</span>
            </SplitReveal>
          </div>
          <ArrowLink href="/services">How we work</ArrowLink>
        </div>
        <div className="border-b border-line">
          {services.map((s, i) => (
            <Link
              key={s.slug}
              href={`/services#${s.slug}`}
              className="group relative grid gap-6 overflow-hidden border-t border-line py-10 md:grid-cols-12 md:items-center md:py-14"
              data-cursor="Explore"
            >
              <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[34%] translate-x-6 opacity-0 transition-all duration-1000 ease-[var(--ease-out-expo)] group-hover:translate-x-0 group-hover:opacity-100 md:block">
                <Fill media={s.image} sizes="34vw" />
              </div>
              <span className="label text-stone md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <Icon name={s.icon} size={44} strokeWidth={1.1} className="text-glow md:col-span-1" />
              <div className="md:col-span-6">
                <h3 className="display text-[clamp(2rem,4.2vw,4.2rem)] text-paper transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-3">
                  {s.title}
                </h3>
                <p className="mt-4 max-w-lg text-lg text-mist">{s.lede}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Process: sticky story with the framing timelapse */}
      <section className="woodgrain relative px-gutter py-28 md:py-36">
        <div className="mb-10 max-w-3xl">
          <Eyebrow className="mb-5">Tools on / How we build</Eyebrow>
          <SplitReveal className="display text-[clamp(2.6rem,6vw,6rem)] text-paper">
            First chat <span className="concrete-text">to final handover</span>
          </SplitReveal>
        </div>
        <ProcessStory steps={process} />
      </section>

      {/* The build, drawn: set-out to moving in */}
      <BuildStory />

      {/* Testimonial */}
      {quote ? (
        <section className="relative overflow-hidden bg-paper px-gutter py-28 text-ink md:py-44">
          <div className="gridlines-light absolute inset-0" aria-hidden />
          <div className="relative mx-auto max-w-6xl">
            <Icon name="quote" size={56} strokeWidth={1} className="mb-10 text-cedar" />
            <SplitReveal as="blockquote" className="text-[clamp(1.6rem,3vw,3rem)] font-light leading-[1.22] tracking-[-0.01em] text-ink">
              {quote.quote}
            </SplitReveal>
            <Reveal className="mt-12 flex flex-wrap items-center justify-between gap-6">
              <p className="label text-ink/70">
                {quote.author}
                {quote.project ? ` / ${quote.project}` : ""}
              </p>
              <ArrowLink href="/testimonials" light>
                Client stories
              </ArrowLink>
            </Reveal>
          </div>
        </section>
      ) : null}

      {/* Team teaser */}
      <section className="relative pt-10">
        {/* Whole crew, uncropped: the frame matches the photo's proportions. */}
        <div className="relative aspect-[1608/866] w-full overflow-hidden bg-ash">
          <Fill media={copy.about.teamBanner} sizes="100vw" />
        </div>
        <div className="px-gutter pb-20 pt-12">
          <Eyebrow className="mb-5">The crew</Eyebrow>
          <SplitReveal className="display max-w-[16ch] text-[clamp(2.6rem,6.5vw,6.5rem)] text-paper">
            Family owned. <span className="concrete-text">Crew driven.</span>
          </SplitReveal>
          <Reveal className="pointer-events-auto mt-10">
            <ArrowLink href="/about">Meet the team</ArrowLink>
          </Reveal>
        </div>
      </section>

      {/* Off the tools / social */}
      <section className="px-gutter py-28 md:py-36">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Eyebrow className="mb-5">Tools off</Eyebrow>
            <SplitReveal className="display max-w-[16ch] text-[clamp(2.4rem,5vw,5rem)] text-paper">
              Follow <span className="concrete-text">the crew</span>
            </SplitReveal>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href={settings.facebook}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 border border-line px-5 py-4 text-paper transition-colors duration-500 hover:border-paper"
            >
              <Icon name="facebook" size={20} />
              <span className="label">Facebook</span>
              <span className="text-sm text-stone">{settings.facebookFollowers}</span>
            </a>
            <a
              href={settings.instagram}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 border border-line px-5 py-4 text-paper transition-colors duration-500 hover:border-paper"
            >
              <Icon name="instagram" size={20} />
              <span className="label">{settings.instagramHandle}</span>
            </a>
          </div>
        </div>
        {/* 4 columns: two tall tiles + eight squares = a full 4 x 3 block. */}
        <Reveal className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4" stagger={0.05}>
          {feed.items.map((m, i) => {
            const tall = i === 0 || i === 6;
            return (
              <a
                key={m.id}
                href={m.href}
                target="_blank"
                rel="noreferrer"
                data-reveal
                data-cursor="View"
                className={`group relative aspect-square overflow-hidden bg-ash ${tall ? "md:row-span-2 md:aspect-auto" : ""}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- remote social CDN images */}
                <img
                  src={m.src}
                  alt={m.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover grayscale-[35%] transition-all duration-1000 group-hover:scale-105 group-hover:grayscale-0"
                />
              </a>
            );
          })}
        </Reveal>
      </section>
    </>
  );
}
