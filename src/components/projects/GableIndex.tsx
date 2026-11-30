"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Icon } from "@/components/icons";
import type { Award, Project } from "@/content/types";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { GABLE, RECT } from "./gable";

/**
 * Giant project-name index. Hovering a name reveals the home inside a
 * gable-shaped window that follows the cursor (with a brief ripple as the
 * image changes). Clicking opens the gable to full screen and goes to the
 * project.
 */
export function GableIndex({ projects, awards }: { projects: Project[]; awards: Award[] }) {
  const router = useRouter();
  const winRef = useRef<HTMLDivElement>(null);
  const dispRef = useRef<SVGFEDisplacementMapElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [hoverable, setHoverable] = useState(false);
  const leaving = useRef(false);

  useEffect(() => {
    setHoverable(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  // Follow the cursor.
  useEffect(() => {
    if (!hoverable) return;
    const el = winRef.current!;
    const xTo = gsap.quickTo(el, "x", { duration: 0.7, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.7, ease: "power3" });
    const move = (e: PointerEvent) => {
      if (leaving.current) return;
      xTo(e.clientX - el.offsetWidth / 2);
      yTo(e.clientY - el.offsetHeight * 0.55);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [hoverable]);

  // Show / hide the window, with a ripple each time the image changes.
  useEffect(() => {
    if (!hoverable || leaving.current) return;
    const el = winRef.current!;
    gsap.to(el, { autoAlpha: active === null ? 0 : 1, scale: active === null ? 0.85 : 1, duration: 0.6, ease: "expo.out" });
    if (active !== null && dispRef.current && !prefersReducedMotion()) {
      gsap.fromTo(dispRef.current, { attr: { scale: 70 } }, { attr: { scale: 0 }, duration: 1.1, ease: "expo.out" });
    }
  }, [active, hoverable]);

  const open = (e: MouseEvent<HTMLAnchorElement>, i: number, href: string) => {
    if (!hoverable || prefersReducedMotion() || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    leaving.current = true;
    setActive(i);
    const el = winRef.current!;
    window.__mbSkipCurtain = true;
    gsap
      .timeline({ onComplete: () => router.push(href) })
      .to(el, { autoAlpha: 1, scale: 1, duration: 0.2 })
      .to(el, { x: 0, y: 0, width: window.innerWidth, height: window.innerHeight, clipPath: RECT, duration: 1, ease: "expo.inOut" });
  };

  return (
    <div className="relative">
      <svg className="absolute h-0 w-0" aria-hidden>
        <filter id="gable-ripple">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="2" seed="7" />
          <feDisplacementMap ref={dispRef} in="SourceGraphic" scale="0" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      <ul className="border-b border-line" onMouseLeave={() => !leaving.current && setActive(null)}>
        {projects.map((p, i) => {
          const award = awards.find((a) => p.awardIds.includes(a.id) && a.level === "Gold") ?? awards.find((a) => p.awardIds.includes(a.id));
          const dim = active !== null && active !== i;
          return (
            <li key={p.slug} className="border-t border-line">
              <Link
                href={`/projects/${p.slug}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={(e) => open(e, i, `/projects/${p.slug}`)}
                className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-5 md:grid-cols-[4rem_1fr_auto_auto] md:gap-8 md:py-6"
              >
                <span className="label text-stone">{String(i + 1).padStart(2, "0")}</span>
                <span
                  className={`display text-[clamp(2.6rem,8.5vw,8.5rem)] transition-[opacity,letter-spacing,transform] duration-700 ease-[var(--ease-out-expo)] ${
                    dim ? "opacity-25" : "opacity-100"
                  } ${active === i ? "concrete-text translate-x-3 tracking-[0.01em]" : "text-paper"}`}
                >
                  {p.name}
                </span>
                <span className="hidden text-right md:block">
                  <span className="label block text-mist">{p.suburb ?? p.location}</span>
                  <span className="label mt-1 block text-stone">
                    {[p.year, p.type].filter(Boolean).join(" / ")}
                  </span>
                </span>
                {award ? (
                  <span className="label hidden items-center gap-2 text-glow md:flex">
                    <Icon name="award" size={18} />
                    {award.year} {award.level}
                  </span>
                ) : (
                  <span className="hidden md:block" />
                )}
                {/* Touch screens: a small gable thumbnail on each row instead. */}
                {!hoverable ? (
                  <span className="relative col-start-3 row-start-1 block h-20 w-16 overflow-hidden" style={{ clipPath: GABLE }}>
                    <Image src={p.cover.src} alt="" fill sizes="64px" className="object-cover" />
                  </span>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>

      {hoverable ? (
        <div
          ref={winRef}
          className="pointer-events-none fixed left-0 top-0 z-[60] invisible opacity-0"
          style={{ width: "min(26vw, 380px)", height: "min(32vw, 470px)", clipPath: GABLE }}
          aria-hidden
        >
          <div className="absolute inset-0" style={{ filter: "url(#gable-ripple)" }}>
            {projects.map((p, i) => (
              <Image
                key={p.slug}
                src={p.cover.src}
                alt=""
                fill
                sizes="45vw"
                className={`object-cover transition-opacity duration-500 ${active === i ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
