"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Muted, looping background-style video. The file only starts downloading
 * when it's near the viewport, and pauses when it scrolls away.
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
  const [load, setLoad] = useState(eager);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoad(true);
          if (!reduce) el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className={`h-full w-full object-cover ${className}`}
      poster={poster}
      muted
      loop
      playsInline
      autoPlay={eager}
      preload={eager ? "auto" : "none"}
      aria-label={label}
      src={load ? src : undefined}
    />
  );
}
