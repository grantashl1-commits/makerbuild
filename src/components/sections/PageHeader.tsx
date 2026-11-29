"use client";

import { useRef, type ReactNode } from "react";
import { onIntroDone } from "@/components/motion/Preloader";
import { Fill } from "@/components/ui/Picture";
import { Video } from "@/components/ui/Video";
import type { Media, VideoMedia } from "@/content/types";
import { gsap, prefersReducedMotion, SplitText, useGSAP } from "@/lib/gsap";

/**
 * Inner-page opener: eyebrow, large split headline, intro, and an optional
 * image or film that opens from a narrow slot and parallaxes on scroll.
 */
export function PageHeader({
  eyebrow,
  title,
  intro,
  media,
  video,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  media?: Media;
  video?: VideoMedia;
  aside?: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    (_c, contextSafe) => {
      const root = ref.current!;
      const h1 = root.querySelector<HTMLElement>("h1")!;
      if (prefersReducedMotion()) {
        gsap.set([h1, "[data-ph-fade]"], { opacity: 1 });
        return;
      }
      let split: SplitText | undefined;
      const play = contextSafe!(() => {
        split = SplitText.create(h1, { type: "lines", mask: "lines" });
        gsap.set(h1, { opacity: 1 });
        const tl = gsap.timeline({ defaults: { ease: "expo.out" }, delay: 0.25 });
        tl.from(split.lines, { yPercent: 115, duration: 1.5, stagger: 0.08 })
          .fromTo("[data-ph-fade]", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.3, stagger: 0.08 }, 0.35)
          .fromTo("[data-ph-media]", { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut" }, 0.1)
          .fromTo("[data-ph-media-inner]", { scale: 1.3 }, { scale: 1, duration: 2.2 }, 0.1);
      });
      const off = onIntroDone(() => document.fonts.ready.then(play));
      gsap.to("[data-ph-media-inner]", {
        yPercent: 12,
        ease: "none",
        scrollTrigger: { trigger: "[data-ph-media]", start: "top top+=80", end: "bottom top", scrub: true },
      });
      return () => {
        off();
        split?.revert();
      };
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="relative pt-[calc(var(--header-h)+10vh)]">
      <div className="px-gutter">
        <p data-ph-fade data-reveal className="label mb-8 flex items-center gap-3 text-glow">
          <svg viewBox="0 0 24 24" className="h-2.5 w-2.5" fill="currentColor" aria-hidden>
            <path d="M12 3l9.5 17h-19z" />
          </svg>
          {eyebrow}
        </p>
        <h1 data-split className="display max-w-[14ch] text-[clamp(3rem,9vw,9.5rem)] text-paper">
          {title}
        </h1>
        {(intro || aside) && (
          <div className="mt-12 grid gap-8 pb-16 md:grid-cols-12 md:pb-24">
            {intro ? (
              <p data-ph-fade data-reveal className="text-lg leading-relaxed text-mist md:col-span-6 md:col-start-7 md:text-xl">
                {intro}
              </p>
            ) : null}
            {aside ? (
              <div data-ph-fade data-reveal className="md:col-span-5 md:row-start-1">
                {aside}
              </div>
            ) : null}
          </div>
        )}
      </div>
      {media || video ? (
        <div data-ph-media className={`relative h-[72svh] min-h-[420px] overflow-hidden bg-ash ${intro || aside ? "" : "mt-16"}`}>
          <div data-ph-media-inner className="absolute inset-0 will-change-transform">
            {video ? <Video src={video.src} poster={video.poster} eager label={video.caption} /> : media ? <Fill media={media} priority sizes="100vw" /> : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}
