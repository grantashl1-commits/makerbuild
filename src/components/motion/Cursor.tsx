"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Desktop-only follower that grows into a labelled disc over anything with
 * data-cursor="View" (project cards, galleries, video).
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const el = ref.current!;
    const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
    let px = -1;
    let py = -1;
    const probe = () => {
      if (px < 0) return;
      const t = document.elementFromPoint(px, py)?.closest<HTMLElement>("[data-cursor]");
      const next = t?.dataset.cursor ?? "";
      setLabel((prev) => (prev === next ? prev : next));
    };
    const move = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      xTo(px);
      yTo(py);
      probe();
    };
    const leave = () => {
      px = -1;
      setLabel("");
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", probe, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", probe);
      document.removeEventListener("pointerleave", leave);
    };
  }, [enabled]);

  if (!enabled) return null;
  const active = label !== "";
  return (
    <div ref={ref} className="pointer-events-none fixed left-0 top-0 z-[70]" aria-hidden>
      <div
        className={`flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-[width,height,background-color] duration-500 ease-[var(--ease-out-expo)] ${
          active ? "h-24 w-24 bg-paper/95 text-ink" : "h-0 w-0 bg-paper"
        }`}
      >
        <span className={`label text-[0.7rem] transition-opacity duration-300 ${active ? "opacity-100" : "opacity-0"}`}>{label}</span>
      </div>
    </div>
  );
}
