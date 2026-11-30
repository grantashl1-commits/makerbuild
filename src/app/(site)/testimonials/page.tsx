import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { Reveal, SplitReveal } from "@/components/motion/Reveal";
import { PageHeader } from "@/components/sections/PageHeader";
import { ArrowLink, Eyebrow } from "@/components/ui/bits";
import { Picture } from "@/components/ui/Picture";
import { getSettings, getTestimonials } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "What Maker Build clients say about building with Aaron, Kyly and the team.",
};

export default async function TestimonialsPage() {
  const [testimonials, settings] = await Promise.all([getTestimonials(), getSettings()]);

  return (
    <>
      <PageHeader
        eyebrow="Client stories"
        title={
          <>
            Every build, <span className="concrete-text">one to recommend.</span>
          </>
        }
        intro="That's the standard Aaron sets for every job, and the best judges of it are the people we build for."
      />

      <section className="px-gutter pb-24 md:pb-36">
        <div className="space-y-px bg-line">
          {testimonials.map((t, i) => (
            <article key={i} className="grid gap-12 bg-ink py-16 md:grid-cols-12 md:py-24">
              <div className="md:col-span-8">
                <Icon name="quote" size={52} strokeWidth={1} className="mb-10 text-cedar" />
                <SplitReveal as="blockquote" className="text-[clamp(1.6rem,2.8vw,2.8rem)] font-light leading-[1.22] text-paper">
                  {t.quote}
                </SplitReveal>
                <Reveal className="mt-10 flex items-center gap-4">
                  <span className="h-px w-10 bg-glow" />
                  <p className="label text-bone">
                    {t.author}
                    {t.project ? <span className="text-stone"> / {t.project}</span> : null}
                  </p>
                </Reveal>
              </div>
              {t.image ? (
                <Reveal className="md:col-span-3 md:col-start-10">
                  <figure>
                    <Picture media={t.image} sizes="(min-width: 768px) 25vw, 100vw" />
                    <figcaption className="label mt-3 text-[0.68rem] text-stone">As posted on Facebook</figcaption>
                  </figure>
                </Reveal>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section className="concrete px-gutter py-24 md:py-32">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Eyebrow className="mb-5">Built with us?</Eyebrow>
            <SplitReveal className="display text-[clamp(2.4rem,5vw,5rem)] text-paper">We&rsquo;d love to hear how it went.</SplitReveal>
          </div>
          <Reveal className="flex flex-col gap-6 md:col-span-4 md:col-start-9">
            <a href={settings.facebook} target="_blank" rel="noreferrer" className="label ulink inline-flex w-fit items-center gap-3 text-paper">
              <Icon name="facebook" size={18} /> Leave a review on Facebook
            </a>
            <ArrowLink href="/contact">Start your project</ArrowLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
