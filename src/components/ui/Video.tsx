"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Icon } from "@/components/icons";
import { useLenis } from "@/components/motion/SmoothScroll";

/**
 * Muted, looping background-style video. The file starts downloading as it
 * nears the viewport, plays automatically while it's on screen and pauses
 * when it scrolls away.
 */
export function Video({
  src,
  poster,
  className = "",
  eager = false,
  label,
}: {
  src: string;
  poster?: string;
  className?: string;
  eager?: boolean;
  label?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const visible = useRef(eager);
  const [load, setLoad] = useState(eager);

  const tryPlay = () => {
    const el = ref.current;
    if (!el || !visible.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.muted = true;
    el.play().catch(() => {});
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          setLoad(true);
          tryPlay();
        } else {
          el.pause();
        }
      },
      { rootMargin: "200px 0px", threshold: 0.01 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The source is only attached once near the viewport, so start playback
  // when it's actually ready rather than at the moment it scrolled in.
  useEffect(() => {
    if (load) tryPlay();
  }, [load]);

  return (
    <video
      ref={ref}
      className={`h-full w-full object-cover ${className}`}
      poster={poster}
      muted
      loop
      playsInline
      autoPlay={eager}
      preload={eager ? "auto" : "metadata"}
      aria-label={label}
      src={load ? src : undefined}
      onCanPlay={tryPlay}
    />
  );
}

/**
 * A playing background video that opens a full-screen player when clicked.
 */
export function WatchableVideo({ src, poster, label, className = "" }: { src: string; poster?: string; label?: string; className?: string }) {
  const [open, setOpen] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open, lenis]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`group absolute inset-0 block h-full w-full cursor-pointer ${className}`}
        data-cursor="Watch"
        aria-label={`Watch: ${label ?? "video"}`}
      >
        <Video src={src} poster={poster} label={label} />
        <span className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full border border-paper/40 bg-ink/40 text-paper backdrop-blur-sm transition-colors duration-500 group-hover:bg-paper group-hover:text-ink md:hidden">
          <Icon name="play" size={16} />
        </span>
      </button>
      {open
        ? createPortal(
            <div
              className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-md md:p-12"
              role="dialog"
              aria-modal="true"
              aria-label={label}
              onClick={() => setOpen(false)}
            >
              <button
                type="button"
                className="label absolute right-5 top-5 flex items-center gap-3 text-paper"
                onClick={() => setOpen(false)}
                autoFocus
              >
                Close <Icon name="close" size={20} />
              </button>
              <video
                className="max-h-full max-w-full"
                src={src}
                poster={poster}
                controls
                autoPlay
                muted
                playsInline
                onClick={(e) => e.stopPropagation()}
              />
              {label ? <p className="label absolute bottom-6 left-0 right-0 text-center text-mist">{label}</p> : null}
            </div>,
            document.body
          )
        : null}
    </>
  );
}
