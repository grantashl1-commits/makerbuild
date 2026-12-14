import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { Reveal, ScrubWords, SplitReveal } from "@/components/motion/Reveal";
import { Marquee } from "@/components/motion/Scroll";
import { PageHeader } from "@/components/sections/PageHeader";
import { ArrowLink, Eyebrow } from "@/components/ui/bits";
import { Fill, Picture } from "@/components/ui/Picture";
import { getCopy, getPhotoSet, getSettings, getTeam } from "@/lib/cms";

export const metadata: Metadata = {
  title: "About",
  description: "Meet Aaron, Kyly and the Maker Build team: family-owned, award-winning builders based in Kinloch and building across the wider Taupō area.",
};

export default async function AboutPage() {
  const [copy, team, life, onSite, settings] = await Promise.all([getCopy(), getTeam(), getPhotoSet("life"), getPhotoSet("onSite"), getSettings()]);
  const owners = team.slice(0, 2);
  const library = life.find((m) => m.src.includes("fb65"));
  const league = life.find((m) => m.src.includes("fb60"));
  // On-site and leadership photos only; the rest of the set stays in the library.
  const pick = (set: typeof life, id: string) => set.find((m) => m.src.includes(id));
  const people = [pick(life, "fb11"), pick(life, "fb06"), pick(onSite, "fb53")].filter((m): m is (typeof life)[number] => Boolean(m));

  return (
    <>
      <PageHeader
        eyebrow="About Maker Build"
        title={copy.about.title}
      />

      {/* Whole team, shown uncropped at the photo's own proportions. */}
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
              The team behind <span className="concrete-text">every build</span>
            </SplitReveal>
          </div>
        </div>
        <div className="grid gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m) => (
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
        <Marquee items={["Licensed Building Practitioners", "Registered Master Builders", "House of the Year Gold"]} className="display text-[clamp(2.4rem,6vw,6rem)] text-paper/80" />
      </section>

      {/* Our people */}
      <section className="px-gutter py-24 md:py-36">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-[calc(var(--header-h)+2rem)]">
              <Eyebrow className="mb-5">Our people</Eyebrow>
              <SplitReveal className="display text-[clamp(2.4rem,4.6vw,4.6rem)] text-paper">
                Led on site <span className="concrete-text">by the owners</span>
              </SplitReveal>
              <Reveal className="mt-6">
                <p className="text-lg leading-relaxed text-mist">
                  Every Maker Build home is built by our own team and led on site by its directors. Apprentices learn the trade alongside our qualified builders, so skills and standards are passed on in person, and every build is held to the same standard.
                </p>
              </Reveal>
            </div>
          </div>
          <Reveal className="grid grid-cols-2 gap-3 md:col-span-8 md:gap-4" stagger={0.1}>
            {people.map((m, i) => (
              <figure key={m.src} data-reveal className={i === 2 ? "col-span-2" : ""}>
                <div className={`relative overflow-hidden bg-ash ${i === 2 ? "aspect-[2/1]" : "aspect-[4/5]"}`}>
                  <Fill media={m} sizes={i === 2 ? "(min-width: 768px) 60vw, 100vw" : "(min-width: 768px) 30vw, 50vw"} />
                </div>
                <figcaption className="mt-3 text-sm text-stone">{m.alt}</figcaption>
              </figure>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Community */}
      {library || league ? (
        <section className="bg-paper px-gutter py-24 text-ink md:py-36">
          <div className="grid gap-12 md:grid-cols-12 md:items-center">
            <div className="md:col-span-5">
              <p className="label mb-5 text-cedar">Community</p>
              <SplitReveal className="display text-[clamp(2.4rem,4.6vw,4.6rem)]">
                Invested in <span className="concrete-text-dark">Kinloch</span>
              </SplitReveal>
              <Reveal className="mt-6">
                <p className="text-lg leading-relaxed text-ink/70">
                  Kinloch is where we live as well as where we build. We support it where we can, from the Kinloch Beach Library and Toy Shed to the local junior league team.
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
              Qualified builder or aspiring apprentice?
            </SplitReveal>
          </div>
          <Reveal className="space-y-6 md:col-span-4 md:col-start-9">
            <p className="text-lg text-mist">We are always glad to hear from capable people who take pride in their work, whether you are a qualified builder or ready to start an apprenticeship. Email us with a little about yourself and your experience.</p>
            <a href={`mailto:${settings.email}?subject=Joining%20the%20Maker%20Build%20team`} className="label ulink inline-flex items-center gap-3 text-paper">
              <Icon name="mail" size={18} /> {settings.email}
            </a>
          </Reveal>
        </div>
        <Reveal className="mt-14">
          <ArrowLink href="/projects">See our work</ArrowLink>
        </Reveal>
      </section>
    </>
  );
}
