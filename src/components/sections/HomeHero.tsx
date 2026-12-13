"use client";

import { useRef } from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { onIntroDone } from "@/components/motion/Preloader";
import { Video } from "@/components/ui/Video";
import type { VideoMedia } from "@/content/types";
import { gsap, prefersReducedMotion, SplitText, useGSAP } from "@/lib/gsap";

export function HomeHero({
  video,
  eyebrow,
  title,
  sub,
  credit,
}: {
  video: VideoMedia;
  eyebrow: string;
  title: string;
  sub: string;
  credit?: { label: string; href: string };
}) {
  const ref = useRef<HTMLElement>(null);
  // "Award-winning homes. Family built." -> second sentence cast in concrete.
  const cut = title.indexOf(". ");
  const lead = cut > -1 ? title.slice(0, cut + 1) : title;
  const rest = cut > -1 ? title.slice(cut + 2) : "";

  useGSAP(
    (_c, contextSafe) => {
      const root = ref.current!;
      const h1 = root.querySelector<HTMLElement>("h1")!;
      if (prefersReducedMotion()) {
        gsap.set([h1, "[data-hero-fade]"], { opacity: 1 });
        return;
      }

      // Scroll-out: the film pushes in slightly and the copy lifts away.
      gsap.to("[data-hero-media]", {
        scale: 1.12,
        yPercent: 8,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("[data-hero-copy]", {
        yPercent: -30,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "70% top", scrub: true },
      });

      let split: SplitText | undefined;
      const play = contextSafe!(() => {
        split = SplitText.create(h1, { type: "lines", mask: "lines" });
        gsap.set(h1, { opacity: 1 });
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.fromTo("[data-hero-media]", { scale: 1.25 }, { scale: 1, duration: 2.4 }, 0)
          .from(split.lines, { yPercent: 115, duration: 1.6, stagger: 0.1 }, 0.15)
          .fromTo("[data-hero-fade]", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.4, stagger: 0.1 }, 0.6);
      });
      const off = onIntroDone(() => document.fonts.ready.then(play));
      return () => {
        off();
        split?.revert();
      };
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="relative h-svh min-h-[640px] overflow-hidden bg-ink">
      <div data-hero-media className="absolute inset-0 will-change-transform">
        <Video src={video.src} poster={video.poster} eager label={video.caption} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/10 to-ink/85" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/50 to-transparent" />

      <div data-hero-copy className="relative flex h-full flex-col justify-end px-gutter pb-[11svh] pt-[calc(var(--header-h)+1.5rem)]">
        <p data-hero-fade data-reveal className="label mb-6 text-mist">
          {eyebrow}
        </p>
        <h1 data-split className="display max-w-[12ch] text-[clamp(3.4rem,min(10.5vw,14svh),12rem)] text-paper">
          {lead}
          {rest ? <span className="concrete-text"> {rest}</span> : null}
        </h1>
        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p data-hero-fade data-reveal className="max-w-md text-lg leading-relaxed text-bone/85">
            {sub}
          </p>
          <div data-hero-fade data-reveal className="flex items-center gap-6">
            <div className="flex items-center gap-3 border-l border-glow/60 pl-4">
              <Icon name="award" size={26} className="text-glow" />
              <p className="label text-[0.72rem] leading-relaxed text-bone">
                2 &times; Gold, House of the Year 2021
                <br />
                <span className="text-mist">National Top 100</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {credit ? (
        <Link
          href={credit.href}
          data-hero-fade
          data-reveal
          className="label ulink absolute right-[var(--gutter)] top-[calc(var(--header-h)+1rem)] hidden text-[0.68rem] text-mist hover:text-paper md:block"
        >
          {credit.label}
        </Link>
      ) : null}

      <div data-hero-fade data-reveal className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-mist md:flex">
        <span className="label text-[0.65rem]">Scroll</span>
        <span className="relative block h-10 w-px overflow-hidden bg-paper/20">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2s_var(--ease-in-out-quart)_infinite] bg-paper" />
        </span>
      </div>
    </section>
  );
}
