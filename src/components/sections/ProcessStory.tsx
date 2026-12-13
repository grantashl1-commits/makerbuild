"use client";

import { useRef } from "react";
import { Fill } from "@/components/ui/Picture";
import { Video } from "@/components/ui/Video";
import type { ProcessStep } from "@/content/types";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

/**
 * The steps as rows: each step's words and its photo or film sit side by side
 * between the same two rules, scroll as one block and fade in and out
 * together. The media is cropped to its row, so it never runs into the next
 * step.
 */
export function ProcessStory({ steps }: { steps: ProcessStep[] }) {
  const ref = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      ref.current!.querySelectorAll<HTMLElement>("[data-step]").forEach((row) => {
        const scrollTrigger = { trigger: row, start: "top bottom", end: "bottom top", scrub: true };
        gsap
          .timeline({ scrollTrigger })
          .fromTo(row, { opacity: 0.15 }, { opacity: 1, ease: "none", duration: 0.35 })
          .to(row, { opacity: 1, duration: 0.3 })
          .to(row, { opacity: 0.15, ease: "none", duration: 0.35 });
        // Gentle drift inside the frame; the overscale keeps the edges covered.
        const media = row.querySelector("[data-step-media]");
        if (media) gsap.fromTo(media, { yPercent: -6, scale: 1.12 }, { yPercent: 6, scale: 1.12, ease: "none", scrollTrigger });
      });
    },
    { scope: ref }
  );

  return (
    <ol ref={ref} className="border-b border-line">
      {steps.map((s, i) => (
        <li key={s.title} data-step className="grid gap-8 border-t border-line py-10 lg:grid-cols-2 lg:items-start lg:gap-20 lg:py-14">
          <div className="lg:pt-2">
            <span className="label text-glow">Step {String(i + 1).padStart(2, "0")}</span>
            <h3 className="display mt-5 text-[clamp(2rem,3.6vw,3.6rem)] text-paper">{s.title}</h3>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-mist">{s.body}</p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden bg-ash lg:aspect-auto lg:h-[min(56svh,34vw)]">
            <div data-step-media className="absolute inset-0 will-change-transform">
              {s.video ? (
                <Video src={s.video.src} poster={s.video.poster} label={s.video.caption} />
              ) : s.image ? (
                <Fill media={s.image} sizes="(min-width: 1024px) 50vw, 100vw" />
              ) : null}
            </div>
            <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-ink/80 to-transparent p-5">
              <span className="label text-paper">{String(i + 1).padStart(2, "0")}</span>
              <span className="h-px flex-1 bg-paper/20">
                <span className="block h-px origin-left bg-glow" style={{ transform: `scaleX(${(i + 1) / steps.length})` }} />
              </span>
              <span className="label text-stone">{String(steps.length).padStart(2, "0")}</span>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
