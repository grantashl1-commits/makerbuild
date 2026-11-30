"use client";

import { useRef, useState } from "react";
import { Mark, Shape } from "@/components/brand";
import { LOCKUP_JOST } from "@/components/brand-line";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

/**
 * First-visit intro: the M mark rises out of the dark, then the panel lifts
 * away to reveal the page. Skipped on later page views in the same session.
 */
declare global {
  interface Window {
    __mbIntroDone?: boolean;
  }
}

function introDone() {
  window.__mbIntroDone = true;
  window.dispatchEvent(new Event("mb:intro-done"));
}

/** Runs `fn` once the intro has finished (immediately if it already has). */
export function onIntroDone(fn: () => void) {
  if (window.__mbIntroDone) {
    fn();
    return () => {};
  }
  window.addEventListener("mb:intro-done", fn, { once: true });
  return () => window.removeEventListener("mb:intro-done", fn);
}

export function Preloader() {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      let seen = false;
      try {
        seen = sessionStorage.getItem("mb-intro") === "1";
        sessionStorage.setItem("mb-intro", "1");
      } catch {}
      if (seen || prefersReducedMotion()) {
        setDone(true);
        introDone();
        return;
      }
      document.documentElement.classList.add("intro-playing");
      const tl = gsap.timeline({
        onComplete: () => {
          document.documentElement.classList.remove("intro-playing");
          setDone(true);
        },
      });
      tl.fromTo("[data-pre-mark]", { clipPath: "inset(100% 0 0 0)", y: 20 }, { clipPath: "inset(0% 0 0 0)", y: 0, duration: 1.3, ease: "expo.out" })
        .fromTo("[data-pre-word]", { opacity: 0, letterSpacing: "0.6em" }, { opacity: 1, letterSpacing: "0.32em", duration: 1.2, ease: "expo.out" }, 0.35)
        .fromTo("[data-pre-line]", { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "expo.inOut" }, 0.2)
        .to("[data-pre-inner]", { opacity: 0, y: -30, duration: 0.6, ease: "power2.in" }, 1.65)
        .add(introDone, 1.9)
        .to(ref.current, { yPercent: -100, duration: 1.1, ease: "expo.inOut" }, 1.9);
    },
    { scope: ref }
  );

  if (done) return null;
  return (
    <div ref={ref} data-preloader className="woodgrain fixed inset-0 z-[80] flex items-center justify-center">
      <div data-pre-inner className="flex flex-col items-center gap-6">
        <div data-pre-mark>
          <Mark className="original-only h-16 w-auto text-paper md:h-20" />
          <Shape shape={LOCKUP_JOST} className="navy-only w-[min(78vw,26rem)] text-paper" />
        </div>
        <p data-pre-word className="original-only label text-mist">
          Maker Build
        </p>
        <div data-pre-line className="h-px w-40 origin-left bg-glow/70" />
      </div>
    </div>
  );
}
