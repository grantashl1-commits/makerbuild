"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mark, MarkLine } from "@/components/brand";

/**
 * Signature call to action: the M mark inside a slowly turning ring of
 * text, pinned to the corner instead of a boxed "contact" button.
 */
export function StartBadge() {
  const pathname = usePathname();
  if (pathname.startsWith("/contact")) return null;
  const text = "Start a project — Award-winning — Kinloch + Taupō — ";
  return (
    <Link
      href="/contact"
      aria-label="Start a project with Maker Build"
      className="group fixed bottom-5 right-5 z-30 hidden h-28 w-28 items-center justify-center md:flex"
      data-cursor=""
    >
      <span className="absolute inset-0 rounded-full bg-ink/70 backdrop-blur-md transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-110" />
      <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full animate-[spin-slow_18s_linear_infinite] group-hover:[animation-duration:6s]" aria-hidden>
        <defs>
          <path id="badge-ring" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" />
        </defs>
        <text className="fill-mist font-[family-name:var(--font-cond)] text-[9.5px] font-medium uppercase tracking-[0.2em]">
          <textPath href="#badge-ring">{text}</textPath>
        </text>
      </svg>
      <span className="concrete-mark relative h-7 w-9 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-0.5">
        <Mark className="original-only h-full w-full text-paper" />
        <MarkLine bold className="navy-only h-full w-full text-paper" />
      </span>
    </Link>
  );
}
