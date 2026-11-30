"use client";

import { useRef, useState } from "react";
import { Fill } from "@/components/ui/Picture";
import { Video } from "@/components/ui/Video";
import type { ProcessStep } from "@/content/types";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Sticky storytelling: the media panel stays put while the steps scroll past,
 * cross-fading to match whichever step is in focus.
 */
export function ProcessStory({ steps }: { steps: ProcessStep[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const items = ref.current!.querySelectorAll<HTMLElement>("[data-step]");
      items.forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 60%",
          end: "bottom 60%",
          onToggle: (self) => self.isActive && setActive(i),
        });
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="grid gap-10 lg:grid-cols-2 lg:gap-20">
      <div className="relative lg:order-2">
        <div className="relative aspect-square overflow-hidden bg-ash lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:aspect-auto lg:h-[min(calc(100svh-var(--header-h)-4rem),44vw)]">
          {steps.map((s, i) => (
            <div
              key={s.title}
              className={`absolute inset-0 transition-[opacity,transform] duration-[1.2s] ease-[var(--ease-out-expo)] ${
                i === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
              }`}
              aria-hidden={i !== active}
            >
              {s.video ? (
                <Video src={s.video.src} poster={s.video.poster} label={s.video.caption} />
              ) : s.image ? (
                <Fill media={s.image} sizes="(min-width: 1024px) 50vw, 100vw" />
              ) : null}
            </div>
          ))}
          <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-ink/80 to-transparent p-6">
            <span className="label text-paper">{String(active + 1).padStart(2, "0")}</span>
            <span className="h-px flex-1 bg-paper/20">
              <span
                className="block h-px origin-left bg-glow transition-transform duration-700"
                style={{ transform: `scaleX(${(active + 1) / steps.length})` }}
              />
            </span>
            <span className="label text-stone">{String(steps.length).padStart(2, "0")}</span>
          </div>
        </div>
      </div>

      <ol className="lg:order-1 lg:py-[20vh]">
        {steps.map((s, i) => (
          <li
            key={s.title}
            data-step
            className={`border-t border-line py-10 transition-opacity duration-700 lg:min-h-[55vh] lg:py-14 ${i === active ? "opacity-100" : "lg:opacity-35"}`}
          >
            <span className="label text-glow">Step {String(i + 1).padStart(2, "0")}</span>
            <h3 className="display mt-5 text-[clamp(2rem,3.6vw,3.6rem)] text-paper">{s.title}</h3>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-mist">{s.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
