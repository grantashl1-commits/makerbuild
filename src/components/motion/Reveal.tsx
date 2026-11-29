"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, prefersReducedMotion, SplitText, useGSAP } from "@/lib/gsap";

type Common = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  delay?: number;
  /** Play immediately instead of waiting for the element to scroll into view. */
  immediate?: boolean;
};

/** Fades and lifts each direct [data-reveal] child (or the wrapper itself) into view. */
export function Reveal({ children, className, as: Tag = "div", delay = 0, immediate, stagger = 0.08, y = 40 }: Common & { stagger?: number; y?: number }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = ref.current!;
      const targets = el.querySelectorAll<HTMLElement>("[data-reveal]");
      const items = targets.length ? Array.from(targets) : [el];
      if (prefersReducedMotion()) {
        gsap.set(items, { opacity: 1 });
        return;
      }
      gsap.fromTo(
        items,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 1.4,
          delay,
          stagger,
          scrollTrigger: immediate ? undefined : { trigger: el, start: "top 88%", once: true },
        }
      );
    },
    { scope: ref }
  );
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

/** Headline reveal: each line slides up from behind a mask. */
export function SplitReveal({ children, className, as: Tag = "h2", delay = 0, immediate }: Common) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    (_ctx, contextSafe) => {
      const el = ref.current!;
      if (prefersReducedMotion()) {
        gsap.set(el, { opacity: 1 });
        return;
      }
      let split: SplitText | undefined;
      const run = contextSafe!(() => {
        split = SplitText.create(el, { type: "lines", mask: "lines", autoSplit: true,
          onSplit(self) {
            gsap.set(el, { opacity: 1 });
            return gsap.from(self.lines, {
              yPercent: 115,
              rotate: 2,
              duration: 1.5,
              stagger: 0.09,
              delay,
              ease: "expo.out",
              scrollTrigger: immediate ? undefined : { trigger: el, start: "top 90%", once: true },
            });
          },
        });
      });
      document.fonts.ready.then(run);
      return () => split?.revert();
    },
    { scope: ref }
  );
  return (
    <Tag ref={ref} className={className} data-split="">
      {children}
    </Tag>
  );
}

/** Long statement paragraph: words brighten one by one as you scroll through. */
export function ScrubWords({ children, className, as: Tag = "p" }: Omit<Common, "immediate" | "delay">) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    (_ctx, contextSafe) => {
      const el = ref.current!;
      if (prefersReducedMotion()) return;
      let split: SplitText | undefined;
      const run = contextSafe!(() => {
        split = SplitText.create(el, { type: "words" });
        gsap.fromTo(
          split.words,
          { opacity: 0.14 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
          }
        );
      });
      document.fonts.ready.then(run);
      return () => split?.revert();
    },
    { scope: ref }
  );
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
