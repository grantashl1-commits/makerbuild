import Image from "next/image";
import Link from "next/link";
import { ratio } from "@/components/brand";
import { WORD_JOST } from "@/components/brand-line";
import { WORDMARK } from "@/components/brand-paths";
import { Icon } from "@/components/icons";
import { SplitReveal } from "@/components/motion/Reveal";
import { settings, trustBadges } from "@/content/site";
import { nav } from "./nav";

export function Footer() {
  return (
    <footer className="woodgrain relative overflow-hidden text-mist">
      <div className="gridlines absolute inset-0" aria-hidden />

      {/* Closing call to action */}
      <section className="relative border-b border-line px-gutter pb-20 pt-28 md:pb-28 md:pt-40">
        <p className="label mb-8 text-glow">Start a project</p>
        <SplitReveal className="display max-w-[15ch] text-[clamp(2.75rem,8vw,8.5rem)] text-paper">
          Let&rsquo;s build something <span className="concrete-text text-glow">worth</span> recommending.
        </SplitReveal>
        <div className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
          <Link
            href="/contact"
            className="group inline-flex w-fit items-center gap-5 bg-paper px-8 py-5 text-ink transition-colors duration-500 hover:bg-glow"
          >
            <span className="label text-[0.85rem]">Get in touch</span>
            <Icon name="arrow" size={18} className="transition-transform duration-500 group-hover:translate-x-1.5" />
          </Link>
          <a href={`tel:${settings.phoneHref}`} className="ulink w-fit text-xl text-paper">
            {settings.phone}
          </a>
        </div>
      </section>

      <div className="relative grid gap-12 px-gutter py-16 md:grid-cols-4">
        <div className="space-y-3">
          <p className="label text-stone">Contact</p>
          <a href={`mailto:${settings.email}`} className="ulink flex w-fit items-center gap-3 text-paper">
            <Icon name="mail" size={18} /> {settings.email}
          </a>
          <a href={`tel:${settings.phoneHref}`} className="ulink flex w-fit items-center gap-3 text-paper">
            <Icon name="phone" size={18} /> {settings.phone}
          </a>
          <p className="flex items-center gap-3">
            <Icon name="pin" size={18} /> {settings.postal}
          </p>
        </div>
        <div className="space-y-3">
          <p className="label text-stone">Explore</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 md:grid-cols-1">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="ulink text-paper/90 hover:text-paper">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-3">
          <p className="label text-stone">Follow along</p>
          <a href={settings.facebook} target="_blank" rel="noreferrer" className="group flex items-center gap-3 text-paper">
            <Icon name="facebook" size={20} />
            <span className="ulink">hellomakerbuild</span>
            <span className="text-sm text-stone">{settings.facebookFollowers} followers</span>
          </a>
          <a href={settings.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-paper">
            <Icon name="instagram" size={20} />
            <span className="ulink">{settings.instagramHandle}</span>
          </a>
        </div>
        <div className="space-y-4">
          <p className="label text-stone">Qualified + accredited</p>
          <Image
            src={trustBadges.src}
            alt={trustBadges.alt}
            width={trustBadges.width ?? 1048}
            height={trustBadges.height ?? 255}
            className="trust-badges w-full max-w-[18rem] opacity-80 mix-blend-screen invert grayscale"
            sizes="18rem"
          />
        </div>
      </div>

      <div className="relative px-gutter pb-8">
        {/* The wordmark cast in the palette's material (concrete, or navy plaster on bone). */}
        <div
          role="img"
          aria-label="Maker Build"
          className="original-only concrete-wordmark w-full"
          style={{ aspectRatio: `${WORDMARK.viewBox.split(" ")[2]} / ${WORDMARK.viewBox.split(" ")[3]}` }}
        />
        <div className="navy-only">
          <div role="img" aria-label="Maker Build" className="concrete-wordmark w-full" style={{ aspectRatio: `${ratio(WORD_JOST)}` }} />
          {/* Datum line: the level everything is measured from. */}
          <div className="mt-5 flex items-center gap-4 text-stone" aria-hidden>
            <span className="label text-[0.62rem]">&plusmn;0.00</span>
            <span className="h-px flex-1 bg-paper/25" />
            <span className="label text-[0.62rem]">Kinloch, Taup&#333;</span>
          </div>
        </div>
        <div className="mt-6 flex flex-col justify-between gap-2 border-t border-line pt-6 text-sm text-stone sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Maker Build. Award-winning builders, Kinloch + Taupō.</p>
          <p>Family owned. Locally built.</p>
        </div>
      </div>
    </footer>
  );
}
