"use client";

import { useRef, type ReactNode } from "react";
import "@/components/projects/gable";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

// Re-mounts on every navigation: a charcoal curtain lifts off the new page.
export default function Template({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const el = ref.current!;
    const firstLoad = !(window as Window & { __mbNavigated?: boolean }).__mbNavigated;
    (window as Window & { __mbNavigated?: boolean }).__mbNavigated = true;
    // A gable click already opened the next page with its own transition.
    const skip = window.__mbSkipCurtain;
    window.__mbSkipCurtain = false;
    if (firstLoad || skip || prefersReducedMotion()) return;
    gsap.fromTo(el, { display: "block", yPercent: 0 }, { yPercent: -100, duration: 1.1, ease: "expo.inOut", delay: 0.05, onComplete: () => gsap.set(el, { display: "none" }) });
  });
  return (
    <>
      <div ref={ref} className="pointer-events-none fixed inset-0 z-[75] hidden woodgrain" aria-hidden />
      {children}
    </>
  );
}
