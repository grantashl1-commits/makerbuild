"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Media, Project } from "@/content/types";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

type Tile = { media: Media; slug: string; name: string };

/**
 * A drag-anywhere wall of every project photo. Desktop: click and drag (or
 * scroll inside it) to roam; touch: native two-way swipe.
 */
export function ProjectsGallery({ projects }: { projects: Project[] }) {
  const tiles = useMemo(() => {
    const seen = new Set<string>();
    const out: Tile[] = [];
    for (const p of projects) {
      const imgs = [p.cover, p.hero, ...p.gallery.flatMap((r) => r.images)];
      for (const m of imgs) {
        if (seen.has(m.src)) continue;
        seen.add(m.src);
        out.push({ media: m, slug: p.slug, name: p.name });
      }
    }
    // Interleave projects so neighbouring tiles differ.
    return out.sort((a, b) => (a.media.src.length * 7 + a.slug.length) % 11 - ((b.media.src.length * 7 + b.slug.length) % 11));
  }, [projects]);

  const viewport = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const [fine, setFine] = useState(false);
  const dragged = useRef(false);

  useEffect(() => {
    setFine(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  useEffect(() => {
    if (!fine) return;
    const vp = viewport.current!;
    const cv = canvas.current!;
    const reduce = prefersReducedMotion();
    const xTo = gsap.quickTo(cv, "x", { duration: reduce ? 0 : 0.9, ease: "power3" });
    const yTo = gsap.quickTo(cv, "y", { duration: reduce ? 0 : 0.9, ease: "power3" });
    let x = 0;
    let y = 0;
    const bounds = () => ({ minX: vp.clientWidth - cv.scrollWidth, minY: vp.clientHeight - cv.scrollHeight });
    const set = (nx: number, ny: number) => {
      const b = bounds();
      x = Math.min(0, Math.max(b.minX, nx));
      y = Math.min(0, Math.max(b.minY, ny));
      xTo(x);
      yTo(y);
    };
    // Start roughly centred.
    const b0 = bounds();
    set(b0.minX / 2, b0.minY / 2);

    let down = false;
    let sx = 0;
    let sy = 0;
    let ox = 0;
    let oy = 0;
    const onDown = (e: PointerEvent) => {
      down = true;
      dragged.current = false;
      sx = e.clientX;
      sy = e.clientY;
      ox = x;
      oy = y;
      vp.classList.add("cursor-grabbing");
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - sx;
      const dy = e.clientY - sy;
      if (Math.abs(dx) + Math.abs(dy) > 6) dragged.current = true;
      set(ox + dx * 1.4, oy + dy * 1.4);
    };
    const onUp = () => {
      down = false;
      vp.classList.remove("cursor-grabbing");
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      set(x - e.deltaX - (e.shiftKey ? e.deltaY : 0), y - (e.shiftKey ? 0 : e.deltaY));
    };
    vp.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    vp.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      vp.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      vp.removeEventListener("wheel", onWheel);
    };
  }, [fine]);

  const cols = 6;
  return (
    <div className="relative">
      <div
        ref={viewport}
        data-lenis-prevent
        className={`relative h-[82svh] cursor-grab select-none border-y border-line bg-char ${fine ? "overflow-hidden" : "overflow-auto"}`}
        data-cursor={fine ? "Drag" : undefined}
      >
        <div ref={canvas} className="grid w-[260vw] gap-4 p-6 will-change-transform md:w-[210vw]" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
          {Array.from({ length: cols }).map((_, c) => (
            <div key={c} className="flex flex-col gap-4" style={{ marginTop: c % 2 ? "14vh" : 0 }}>
              {tiles
                .filter((_, i) => i % cols === c)
                .map((t) => (
                  <Link
                    key={t.media.src}
                    href={`/projects/${t.slug}`}
                    draggable={false}
                    onClick={(e) => dragged.current && e.preventDefault()}
                    className="group relative block overflow-hidden bg-ash"
                    style={{ aspectRatio: `${t.media.width ?? 4} / ${t.media.height ?? 3}` }}
                  >
                    <Image
                      src={t.media.src}
                      alt={t.media.alt}
                      fill
                      draggable={false}
                      sizes="(min-width: 768px) 34vw, 45vw"
                      className="object-cover grayscale-[40%] transition-[filter,transform] duration-1000 ease-[var(--ease-out-expo)] group-hover:scale-105 group-hover:grayscale-0"
                    />
                    <span className="label absolute inset-x-0 bottom-0 translate-y-full bg-ink/80 px-4 py-3 text-paper backdrop-blur-sm transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0">
                      {t.name}
                    </span>
                  </Link>
                ))}
            </div>
          ))}
        </div>
      </div>
      <p className="label mt-4 text-center text-stone">{fine ? "Drag or scroll to explore / click a photo to open the home" : "Swipe to explore / tap a photo to open the home"}</p>
    </div>
  );
}
