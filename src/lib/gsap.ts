"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  gsap.defaults({ ease: "expo.out", duration: 1.2 });
  // Pinned sections (the zoom scene, the project rail) rebuild themselves when
  // the window crosses a breakpoint, which puts their triggers last in line.
  // Any trigger with a refreshPriority makes ScrollTrigger re-sort every
  // trigger into page order before each refresh, so later sections always
  // measure with the pins above them in place.
  ScrollTrigger.defaults({ refreshPriority: 0 });
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export { gsap, ScrollTrigger, SplitText, useGSAP };
