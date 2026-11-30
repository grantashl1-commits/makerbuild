"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

/**
 * Key facts presented like an architect's drawing: a gable elevation that
 * draws itself, with each fact pinned to it by a dimension line.
 */
export function BlueprintFacts({ facts, sizeM2 }: { facts: { label: string; value: string }[]; sizeM2?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current!;
      const paths = root.querySelectorAll<SVGGeometryElement>("[data-line]");
      if (prefersReducedMotion()) return;
      const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: "top 75%", once: true } });
      paths.forEach((p, i) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        tl.to(p, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" }, i * 0.08);
      });
      tl.fromTo(root.querySelectorAll("[data-fact]"), { opacity: 0, x: -16 }, { opacity: 1, x: 0, stagger: 0.07, duration: 0.9, ease: "expo.out" }, 0.4);
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="grid gap-10 md:grid-cols-12 md:items-center">
      <div className="md:col-span-5">
        <svg viewBox="0 0 400 300" className="h-auto w-full text-mist" fill="none" stroke="currentColor" aria-hidden>
          {/* Ground line */}
          <line data-line x1="10" y1="250" x2="390" y2="250" strokeWidth="1" />
          {/* Two gables, echoing the logo */}
          <path data-line d="M40 250 V130 L130 60 L220 130 V250" strokeWidth="1.4" />
          <path data-line d="M190 250 V150 L270 90 L350 150 V250" strokeWidth="1.4" />
          {/* Openings */}
          <path data-line d="M80 250 V170 H180 V250 M100 170 V250 M160 170 V250" strokeWidth="0.8" />
          <path data-line d="M230 250 V185 H310 V250" strokeWidth="0.8" />
          {/* Dimension lines */}
          <path data-line d="M40 272 H350 M40 266 V278 M350 266 V278" strokeWidth="0.7" strokeDasharray="0" className="text-stone" />
          <path data-line d="M372 90 V250 M366 90 H378 M366 250 H378" strokeWidth="0.7" className="text-stone" />
          <path data-line d="M130 60 L130 30 M270 90 L270 30" strokeWidth="0.6" strokeDasharray="3 4" className="text-stone" />
        </svg>
        <div className="mt-2 flex justify-between">
          <span className="label text-stone">Elevation / indicative</span>
          {sizeM2 ? <span className="label text-glow">{sizeM2} m²</span> : null}
        </div>
      </div>
      <dl className="md:col-span-6 md:col-start-7">
        {facts.map((f, i) => (
          <div key={f.label} data-fact className="grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 border-t border-dashed border-line py-4 last:border-b">
            <span className="label text-stone">{String(i + 1).padStart(2, "0")}</span>
            <dt className="label text-mist">{f.label}</dt>
            <dd className="text-right text-lg text-paper">{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
