"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import type { Project, Suburb } from "@/content/types";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { GABLE } from "./gable";

// Stylised Lake Taupō, drawn from approximate shoreline coordinates.
// Not a survey map: pins are suburb-level only so no client's address is shown.
const SHORE: [number, number][] = [
  [-38.686, 176.074], [-38.705, 176.082], [-38.73, 176.08], [-38.762, 176.068], [-38.8, 176.04], [-38.84, 176.0],
  [-38.878, 175.955], [-38.925, 175.915], [-38.962, 175.87], [-38.982, 175.815], [-38.965, 175.772], [-38.925, 175.742],
  [-38.875, 175.715], [-38.825, 175.705], [-38.78, 175.718], [-38.742, 175.745], [-38.712, 175.795], [-38.69, 175.86],
  [-38.664, 175.905], [-38.668, 175.94], [-38.688, 175.975], [-38.708, 176.01], [-38.694, 176.042],
];
const ISLAND: [number, number][] = [[-38.852, 175.918], [-38.858, 175.931], [-38.868, 175.929], [-38.866, 175.913]];
const RIVER: [number, number][] = [[-38.686, 176.074], [-38.672, 176.084], [-38.66, 176.09], [-38.645, 176.106]];

const SUBURB_POS: Record<Suburb, [number, number]> = {
  Kinloch: [-38.662, 175.914],
  "Acacia Bay": [-38.703, 176.024],
  "Taupō": [-38.686, 176.07],
  Wharewaka: [-38.73, 176.08],
  "Rainbow Point": [-38.716, 176.064],
  "Tūrangi": [-38.99, 175.808],
};

const LON0 = 175.66;
const LON1 = 176.14;
const LAT0 = -38.62;
const LAT1 = -39.02;
const W = 1000;
const H = Math.round(((LAT0 - LAT1) / ((LON1 - LON0) * Math.cos((38.8 * Math.PI) / 180))) * W);

const px = ([lat, lon]: [number, number]): [number, number] => [((lon - LON0) / (LON1 - LON0)) * W, ((LAT0 - lat) / (LAT0 - LAT1)) * H];

/** Smooth closed/open path through points (Catmull-Rom to Bézier). */
function smooth(points: [number, number][], closed: boolean) {
  const p = points.map(px);
  const n = p.length;
  const at = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return closed ? d + " Z" : d;
}

export function ProjectsMap({ projects }: { projects: Project[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Suburb | null>(null);
  const shore = useMemo(() => smooth(SHORE, true), []);
  const island = useMemo(() => smooth(ISLAND, true), []);
  const river = useMemo(() => smooth(RIVER, false), []);
  const centre = useMemo(() => {
    const pts = SHORE.map(px);
    return [pts.reduce((a, p) => a + p[0], 0) / pts.length, pts.reduce((a, p) => a + p[1], 0) / pts.length];
  }, []);

  const groups = useMemo(() => {
    const m = new Map<Suburb, Project[]>();
    for (const p of projects) if (p.suburb) m.set(p.suburb, [...(m.get(p.suburb) ?? []), p]);
    return [...m.entries()];
  }, [projects]);
  const unplaced = projects.filter((p) => !p.suburb);
  const activeProjects = groups.find(([s]) => s === active)?.[1] ?? [];

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      ref.current!.querySelectorAll<SVGPathElement>("[data-draw]").forEach((path, i) => {
        const len = path.getTotalLength();
        gsap.fromTo(path, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 2.4, delay: i * 0.12, ease: "expo.inOut" });
      });
      gsap.fromTo("[data-pin]", { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.9, stagger: 0.12, delay: 1.2, ease: "back.out(2)" });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="grid gap-10 lg:grid-cols-12 lg:items-center">
      <div className="relative lg:col-span-7">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Map of Lake Taupō showing the suburbs where Maker Build has built">
          {/* Contour echoes, like a survey drawing. */}
          {[0.82, 0.64, 0.46].map((s) => (
            <path
              key={s}
              d={shore}
              fill="none"
              stroke="var(--color-line)"
              strokeWidth={1.2 / s}
              transform={`translate(${centre[0] * (1 - s)} ${centre[1] * (1 - s)}) scale(${s})`}
            />
          ))}
          <path data-draw d={shore} fill="rgb(212 208 200 / 0.04)" stroke="var(--color-mist)" strokeWidth="1.6" />
          <path data-draw d={island} fill="none" stroke="var(--color-stone)" strokeWidth="1.2" />
          <path data-draw d={river} fill="none" stroke="var(--color-stone)" strokeWidth="1.2" strokeDasharray="4 6" />
          <text x={centre[0]} y={centre[1] + 30} textAnchor="middle" className="fill-stone font-[family-name:var(--font-cond)] text-[26px] uppercase tracking-[0.5em]">
            Lake Taupō
          </text>
          <text {...(() => { const [x, y] = px([-38.65, 176.11]); return { x: x - 6, y: y - 10 }; })()} textAnchor="end" className="fill-stone font-[family-name:var(--font-cond)] text-[16px] uppercase tracking-[0.3em]">
            Waikato River
          </text>

          {groups.map(([suburb, list]) => {
            const [x, y] = px(SUBURB_POS[suburb]);
            const on = active === suburb;
            return (
              <g
                key={suburb}
                data-pin
                tabIndex={0}
                role="button"
                aria-label={`${suburb}: ${list.length} project${list.length > 1 ? "s" : ""}`}
                onMouseEnter={() => setActive(suburb)}
                onFocus={() => setActive(suburb)}
                onClick={() => setActive(suburb)}
                className="cursor-pointer outline-none"
              >
                <circle cx={x} cy={y} r={on ? 34 : 26} fill="none" stroke="var(--color-glow)" strokeOpacity="0.35" className="transition-all duration-500">
                  {!on ? <animate attributeName="r" values="18;34;18" dur="2.8s" repeatCount="indefinite" /> : null}
                </circle>
                <circle cx={x} cy={y} r={on ? 16 : 13} fill={on ? "var(--color-paper)" : "var(--color-glow)"} className="transition-all duration-500" />
                <text x={x} y={y + 5} textAnchor="middle" className="fill-ink font-[family-name:var(--font-cond)] text-[15px] font-semibold">
                  {list.length}
                </text>
                <text x={x + (x > W * 0.7 ? -28 : 28)} y={y - 22} textAnchor={x > W * 0.7 ? "end" : "start"} className="fill-paper font-[family-name:var(--font-cond)] text-[22px] uppercase tracking-[0.18em]">
                  {suburb}
                </text>
              </g>
            );
          })}
        </svg>
        <p className="label mt-2 text-stone">Not to scale / suburb-level locations only</p>
      </div>

      <div className="lg:col-span-5">
        {active ? (
          <div key={active}>
            <p className="label mb-4 text-glow">{active}</p>
            <ul className="space-y-4">
              {activeProjects.map((p) => (
                <li key={p.slug}>
                  <Link href={`/projects/${p.slug}`} className="group flex items-center gap-5" data-cursor="View">
                    <span className="relative block h-24 w-20 shrink-0 overflow-hidden" style={{ clipPath: GABLE }}>
                      <Image src={p.cover.src} alt="" fill sizes="80px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    </span>
                    <span>
                      <span className="display block text-[clamp(1.8rem,3vw,2.8rem)] text-paper transition-colors group-hover:text-glow">{p.name}</span>
                      <span className="label text-stone">{[p.year, p.type].filter(Boolean).join(" / ")}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div>
            <p className="display text-[clamp(2.2rem,4vw,4rem)] text-paper">
              Built around <span className="concrete-text">the lake</span>
            </p>
            <p className="mt-5 max-w-md text-lg text-mist">Select a pin to see the homes we&rsquo;ve built in each part of the Taupō district.</p>
          </div>
        )}
        {unplaced.length ? (
          <p className="label mt-10 text-stone">
            Also in the wider Taupō district: {unplaced.map((p) => p.name).join(", ")}
          </p>
        ) : null}
      </div>
    </div>
  );
}
