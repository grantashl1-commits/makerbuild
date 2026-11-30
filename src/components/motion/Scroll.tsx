"use client";

import { useRef, type ReactNode } from "react";
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Image inside a fixed frame that drifts and settles as the frame passes
 * through the viewport.
 */
export function Parallax({ children, className = "", amount = 12 }: { children: ReactNode; className?: string; amount?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const inner = ref.current!.firstElementChild as HTMLElement;
      gsap.fromTo(
        inner,
        { yPercent: -amount, scale: 1 + amount / 50 },
        {
          yPercent: amount,
          scale: 1 + amount / 50,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
        }
      );
    },
    { scope: ref }
  );
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <div className="absolute inset-0 will-change-transform">{children}</div>
    </div>
  );
}

/**
 * Pinned "zoom" scene: media starts as a small framed window in the middle
 * of the screen and opens out to full bleed as you scroll, while the
 * overlay copy fades in.
 */
export function ZoomScene({
  media,
  before,
  after,
  className = "",
}: {
  media: ReactNode;
  before?: ReactNode;
  after?: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const root = ref.current!;
      const frame = root.querySelector<HTMLElement>("[data-zoom-frame]")!;
      const inner = root.querySelector<HTMLElement>("[data-zoom-inner]")!;
      const pre = root.querySelector<HTMLElement>("[data-zoom-before]");
      const post = root.querySelector<HTMLElement>("[data-zoom-after]");
      if (prefersReducedMotion()) {
        gsap.set(frame, { clipPath: "inset(0% 0% 0% 0%)" });
        if (post) gsap.set(post, { opacity: 1 });
        return;
      }
      const mm = gsap.matchMedia();
      mm.add({ wide: "(min-width: 768px)", narrow: "(max-width: 767px)" }, (c) => {
        const wide = c.conditions?.wide;
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root, start: "top top", end: "+=160%", scrub: 0.6, pin: true, anticipatePin: 1 },
        });
        tl.fromTo(
          frame,
          { clipPath: wide ? "inset(24% 33% 24% 33%)" : "inset(28% 14% 28% 14%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1 }
        )
          .fromTo(inner, { scale: 1.35 }, { scale: 1, duration: 1 }, 0)
          .to(pre, { opacity: 0, y: -40, duration: 0.35 }, 0)
          .fromTo(post, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.35 }, 0.7);
      });
      return () => mm.revert();
    },
    { scope: ref }
  );
  return (
    <section ref={ref} className={`relative h-svh overflow-hidden bg-ink ${className}`}>
      <div data-zoom-frame className="absolute inset-0 will-change-[clip-path]" style={{ clipPath: "inset(24% 33% 24% 33%)" }}>
        <div data-zoom-inner className="absolute inset-0 will-change-transform">
          {media}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-ink/30" />
      </div>
      {before ? (
        <div data-zoom-before className="pointer-events-none absolute inset-0 flex flex-col items-center justify-between py-[14svh] text-center px-gutter">
          {before}
        </div>
      ) : null}
      {after ? (
        <div data-zoom-after className="absolute inset-0 flex items-end px-gutter pb-[8svh] opacity-0">
          {after}
        </div>
      ) : null}
    </section>
  );
}

/**
 * Pinned horizontal rail: scrolling down moves the track sideways.
 * Falls back to a native swipe row on small screens.
 */
export function HorizontalRail({ children, header, className = "" }: { children: ReactNode; header?: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const root = ref.current!;
      const track = root.querySelector<HTMLElement>("[data-rail-track]")!;
      const progress = root.querySelector<HTMLElement>("[data-rail-progress]");
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const distance = () => track.scrollWidth - window.innerWidth;
        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: 0.8,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (st) => progress && gsap.set(progress, { scaleX: st.progress }),
          },
        });
        // Cards ease in a touch as they enter from the right.
        track.querySelectorAll<HTMLElement>("[data-rail-card] [data-rail-media]").forEach((m) => {
          gsap.fromTo(
            m,
            { scale: 1.18 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: m, containerAnimation: tween, start: "left right", end: "center center", scrub: true },
            }
          );
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );
  return (
    <section ref={ref} className={`relative overflow-hidden lg:h-svh ${className}`}>
      <div className="flex h-full flex-col justify-center gap-8 py-20 lg:py-0 lg:pt-[var(--header-h)]">
        {header}
        <div
          data-rail-track
          className="flex w-max gap-[clamp(1rem,2.5vw,2.5rem)] px-gutter max-lg:w-full max-lg:snap-x max-lg:snap-mandatory max-lg:overflow-x-auto max-lg:pb-4 lg:will-change-transform"
        >
          {children}
        </div>
        <div className="mx-gutter hidden h-px bg-line lg:block">
          <div data-rail-progress className="h-px origin-left scale-x-0 bg-glow" />
        </div>
      </div>
    </section>
  );
}

/**
 * One-line banner that drifts sideways and speeds up / reverses with the
 * scroll. Keep the text short (1-2 short phrases) so it stays readable.
 */
export function Marquee({ items, className = "", speed = 40 }: { items: string[]; className?: string; speed?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const root = ref.current!;
      const rows = root.querySelectorAll<HTMLElement>("[data-marquee-row]");
      if (prefersReducedMotion()) return;
      const width = rows[0].offsetWidth;
      const loop = gsap.to(rows, { x: -width, duration: width / speed, ease: "none", repeat: -1 });
      let direction = 1;
      const st = ScrollTrigger.create({
        trigger: root,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          if (self.direction !== direction) direction = self.direction;
          const v = Math.min(Math.abs(self.getVelocity()) / 400, 5);
          gsap.to(loop, { timeScale: direction * (1 + v), duration: 0.3, overwrite: true });
          gsap.to(loop, { timeScale: direction, duration: 1.2, delay: 0.3 });
        },
      });
      return () => {
        st.kill();
        loop.kill();
      };
    },
    { scope: ref }
  );
  const row = (
    <div data-marquee-row className="flex shrink-0 items-center" aria-hidden>
      {items.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className="px-[0.45em]">{t}</span>
          <svg viewBox="0 0 24 24" className="mx-[0.35em] h-[0.42em] w-[0.42em] text-cedar" fill="currentColor" aria-hidden>
            <path d="M12 3l9.5 17h-19z" />
          </svg>
        </span>
      ))}
    </div>
  );
  return (
    <div ref={ref} className={`flex overflow-hidden whitespace-nowrap ${className}`}>
      <span className="sr-only">{items.join(", ")}</span>
      {row}
      {row}
      {row}
    </div>
  );
}
