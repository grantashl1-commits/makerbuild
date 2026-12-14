"use client";

import { memo, useRef, useState } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

/**
 * "How a home comes together": a scroll-driven drawing of a Maker Build home
 * going up, stage by stage, from set-out to the lights coming on.
 *
 * The house is a cutaway section based on Lacebark (Kinloch): three gabled
 * pavilions joined by flat-roofed links, with the glazed living gable in the
 * middle. Everything is SVG drawn in code, so it stays sharp at any size.
 *
 * Without JavaScript, or with reduced motion, the finished home is shown with
 * every stage listed.
 */

export const buildStages = [
  { title: "Set out", text: "Surveyed and pegged, with string lines marking exactly where your home will sit on the site." },
  { title: "Slab", text: "Boxing, reinforcing steel and under-slab plumbing go in, then the slab is poured and left to cure." },
  { title: "Frames up", text: "Wall frames and roof trusses are stood, and for the first time you can walk through the rooms." },
  { title: "Roof on, closed in", text: "Roofing, windows and doors go on. Once the house is closed in, the interior stays dry." },
  { title: "Wiring and plumbing", text: "Electricians and plumbers rough in while the walls are still open." },
  { title: "Insulation and gib", text: "Insulation goes in, then gib board lines the walls and ceilings." },
  { title: "Paint and finishing", text: "Plastering, paint, the fireplace and the finishing joinery. This is where the detail shows." },
  { title: "Furnished", text: "Your furniture and lighting go in, and the house starts to feel like yours." },
  { title: "Landscaped", text: "Deck, lawn, planting and trees tie the house to the site." },
  { title: "Moving in", text: "The keys are handed over, the lights come on, and it is home." },
];

/* ---------- Geometry (1 m = 40 units) ---------- */

const FFL = 548; // finished floor level
const GROUND = 560;
const PITCH = 0.625; // roof pitch, about 32 degrees

type Pav = { id: string; x0: number; x1: number; eave: number };
type Link = { id: string; x0: number; x1: number; top: number };
type Rect = { x0: number; x1: number; y0: number; y1: number };

const pavs: Pav[] = [
  { id: "l", x0: 150, x1: 470, eave: 428 },
  { id: "m", x0: 600, x1: 1000, eave: 412 },
  { id: "r", x0: 1130, x1: 1450, eave: 428 },
];
const links: Link[] = [
  { id: "a", x0: 470, x1: 600, top: 440 },
  { id: "b", x0: 1000, x1: 1130, top: 440 },
];

const mid = (p: Pav) => (p.x0 + p.x1) / 2;
const ridge = (p: Pav) => p.eave - (PITCH * (p.x1 - p.x0)) / 2;
const roofY = (p: Pav, x: number) => p.eave - PITCH * ((p.x1 - p.x0) / 2 - Math.abs(x - mid(p)));

// Back-wall openings (windows and glazed doors) per structure.
const openings: Record<string, Rect[]> = {
  l: [{ x0: 232, x1: 388, y0: 462, y1: 528 }],
  a: [{ x0: 492, x1: 578, y0: 470, y1: FFL }],
  m: [], // the glazed gable, below
  b: [{ x0: 1022, x1: 1108, y0: 470, y1: FFL }],
  r: [{ x0: 1190, x1: 1390, y0: 458, y1: FFL }],
};
const GLAZE = { x0: 690, x1: 965 }; // middle pavilion: full-height glazed gable
const mPav = pavs[1];
const glazePath = (() => {
  const inset = 16;
  const pts: [number, number][] = [[GLAZE.x0, FFL], [GLAZE.x0, roofY(mPav, GLAZE.x0) + inset]];
  if (mid(mPav) > GLAZE.x0 && mid(mPav) < GLAZE.x1) pts.push([mid(mPav), ridge(mPav) + inset]);
  pts.push([GLAZE.x1, roofY(mPav, GLAZE.x1) + inset], [GLAZE.x1, FFL]);
  return `M${pts.map((p) => p.join(" ")).join("L")}Z`;
})();

const rectPath = (r: Rect) => `M${r.x0} ${r.y0}H${r.x1}V${r.y1}H${r.x0}Z`;
const pavPath = (p: Pav) => `M${p.x0} ${FFL}V${p.eave}L${mid(p)} ${ridge(p)}L${p.x1} ${p.eave}V${FFL}Z`;
const linkPath = (l: Link) => `M${l.x0} ${FFL}V${l.top}H${l.x1}V${FFL}Z`;
const holesFor = (id: string) => (id === "m" ? glazePath : openings[id].map(rectPath).join(""));
const allOpenings = [...Object.values(openings).flat().map(rectPath), glazePath].join("");

// Structures in left-to-right order, for staggered reveals.
const structures = [
  { id: "l", path: pavPath(pavs[0]), x0: 150, x1: 470, top: ridge(pavs[0]) },
  { id: "a", path: linkPath(links[0]), x0: 470, x1: 600, top: links[0].top },
  { id: "m", path: pavPath(pavs[1]), x0: 600, x1: 1000, top: ridge(pavs[1]) },
  { id: "b", path: linkPath(links[1]), x0: 1000, x1: 1130, top: links[1].top },
  { id: "r", path: pavPath(pavs[2]), x0: 1130, x1: 1450, top: ridge(pavs[2]) },
];

/* ---------- Framing ---------- */

type Seg = [number, number, number, number];

const framing = (() => {
  const studs: Seg[] = [];
  const nogs: Seg[] = [];
  const lintels: Rect[] = [];
  const topOf = (id: string, x: number) => {
    const p = pavs.find((q) => q.id === id);
    if (p) return roofY(p, x) + 3;
    return links.find((q) => q.id === id)!.top + 3;
  };
  for (const s of structures) {
    const xs: number[] = [];
    for (let x = s.x0 + 4; x <= s.x1 - 4; x += 24) xs.push(x);
    if (xs[xs.length - 1] < s.x1 - 6) xs.push(s.x1 - 4);
    let prevFull: number | null = null;
    for (const x of xs) {
      const top = topOf(s.id, x);
      if (s.id === "m" && x > GLAZE.x0 - 2 && x < GLAZE.x1 + 2) continue; // glazed: posts instead
      const hole = openings[s.id].find((o) => x > o.x0 - 2 && x < o.x1 + 2);
      if (hole) {
        if (hole.y0 - 10 > top + 4) studs.push([x, hole.y0 - 10, x, top]);
        if (hole.y1 < FFL) studs.push([x, FFL, x, hole.y1 + 2]);
        prevFull = null;
      } else {
        studs.push([x, FFL, x, top]);
        if (prevFull !== null) {
          const y = FFL - 64 + (studs.length % 2 ? 4 : -4);
          nogs.push([prevFull, y, x, y]);
        }
        prevFull = x;
      }
    }
    for (const o of openings[s.id]) lintels.push({ x0: o.x0 - 6, x1: o.x1 + 6, y0: o.y0 - 10, y1: o.y0 - 2 });
  }
  // Glazed gable: posts at the mullions and a beam at eave height.
  const posts: Seg[] = [];
  for (let x = GLAZE.x0; x <= GLAZE.x1 + 1; x += 55) posts.push([x, FFL, x, roofY(mPav, x) + 3]);
  lintels.push({ x0: GLAZE.x0 - 4, x1: GLAZE.x1 + 4, y0: mPav.eave - 2, y1: mPav.eave + 6 });
  return { studs: [...studs, ...posts], nogs, lintels };
})();

const rafters = pavs.map((p) => `M${p.x0 - 6} ${p.eave + 6 * PITCH}L${mid(p)} ${ridge(p)}L${p.x1 + 6} ${p.eave + 6 * PITCH}`);

/* ---------- Gib sheet joints (1.2 m sheets laid horizontally) ---------- */

const joints = (() => {
  const segs: Seg[] = [];
  for (const s of structures) {
    let row = 0;
    for (let y = FFL - 48; y > s.top; y -= 48, row++) segs.push([s.x0, y, s.x1, y]);
    row = 0;
    for (let y = FFL; y > s.top; y -= 48, row++) {
      for (let x = s.x0 + (row % 2 ? 48 : 96); x < s.x1; x += 96) segs.push([x, y, x, y - 48]);
    }
  }
  return segs;
})();

/* ---------- Landscape ---------- */

const rand = (() => {
  let seed = 7;
  return () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
})();
const grass: Seg[] = Array.from({ length: 220 }, () => {
  const x = 10 + rand() * 1580;
  const y = GROUND + 8 + Math.pow(rand(), 1.6) * 130;
  const h = 4 + rand() * 6;
  return [x, y, x + (rand() - 0.5) * 4, y - h];
});
const shrubs = [175, 205, 238, 410, 440, 1150, 1182, 1420, 1448].map((x, i) => ({ x, r: 10 + ((i * 7) % 9) }));

const hills = "M0 482C120 470 210 452 330 458S520 488 640 476S860 440 1000 452S1240 486 1360 470S1520 452 1600 462";

/* ---------- Colours ---------- */

const C = {
  line: "var(--color-mist)",
  faint: "var(--color-stone)",
  timber: "#c9a98a",
  gib: "#e4dfd6",
  joint: "#c3bcaf",
  paint: "#efe9df",
  feature: "#4a5262",
  poche: "#101a28",
  navy: "#011b34",
  glass: "#b4c4d2",
  warm: "#f7d9a2",
  cable: "#eadfcb",
  fabric: "#dcd2c2",
};

/* ---------- Drawing ---------- */

const Drawing = memo(function Drawing() {
  return (
    <>
      <defs>
        <pattern id="bs-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="8" height="8" fill="#b9bfc6" />
          <line x1="0" y1="0" x2="0" y2="8" stroke="#8c949e" strokeWidth="1.2" />
        </pattern>
        <radialGradient id="bs-glow">
          <stop offset="0" stopColor="#ffe6b5" stopOpacity="0.95" />
          <stop offset="0.35" stopColor="#f7d9a2" stopOpacity="0.45" />
          <stop offset="1" stopColor="#f7d9a2" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bs-dusk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1320" />
          <stop offset="1" stopColor="#1d2c44" />
        </linearGradient>
        <linearGradient id="bs-lake" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9d5e0" />
          <stop offset="1" stopColor="#8ea3b8" />
        </linearGradient>
        <clipPath id="bs-interior">
          <path d={structures.map((s) => s.path).join("")} />
        </clipPath>
        <clipPath id="bs-openings">
          <path d={allOpenings} />
        </clipPath>
        <clipPath id="bs-slab">
          <rect data-bs-slabclip x="150" y="540" width="1300" height="40" />
        </clipPath>
        {structures.map((s) => (
          <clipPath key={s.id} id={`bs-wall-${s.id}`}>
            <path d={s.path + holesFor(s.id)} clipRule="evenodd" />
          </clipPath>
        ))}
        {structures.map((s) => (
          <clipPath key={s.id} id={`bs-gibclip-${s.id}`}>
            <rect data-bs-gibclip x={s.x0} y="200" width={s.x1 - s.x0} height="360" />
          </clipPath>
        ))}
        {structures.map((s) => (
          <clipPath key={s.id} id={`bs-paintclip-${s.id}`}>
            <rect data-bs-paintclip x={s.x0} y="200" width={s.x1 - s.x0} height="360" />
          </clipPath>
        ))}
      </defs>

      {/* Dusk sky (moving in) */}
      <rect data-bs="sky" x="0" y="200" width="1600" height="360" fill="url(#bs-dusk)" />
      <g data-bs="moon" fill="#efe6d4">
        <circle cx="1462" cy="252" r="11" />
        <circle cx="1468" cy="248" r="10" fill="#0e1724" />
      </g>

      {/* Hills and lake behind (landscaped) */}
      <g data-bs="hills" fill="none" stroke={C.line} strokeWidth="1" opacity="0.5">
        <path d={hills} />
        <line x1="0" y1="510" x2="1600" y2="510" strokeDasharray="2 6" />
      </g>

      {/* Ground */}
      <line x1="0" y1={GROUND} x2="1600" y2={GROUND} stroke={C.line} strokeWidth="1.2" />

      {/* Slab */}
      <g data-bs="slab" clipPath="url(#bs-slab)">
        <rect x="150" y={FFL} width="1300" height={GROUND - FFL} fill="url(#bs-hatch)" stroke={C.line} strokeWidth="1" />
        <path d={`M150 ${GROUND}v16h40v-16M1450 ${GROUND}v16h-40v-16M560 ${GROUND}v12h40v-12M1000 ${GROUND}v12h40v-12`} fill="none" stroke={C.line} strokeDasharray="3 3" />
      </g>
      {/* View through the glass: Lake Taupo and the far shore */}
      <g data-bs="glass" clipPath="url(#bs-openings)">
        <rect x="150" y="280" width="1300" height="270" fill="url(#bs-lake)" opacity="0.55" />
        <path d="M150 506C300 492 420 500 560 490S820 470 980 484S1260 500 1450 488V510H150Z" fill="#7f93a8" opacity="0.55" />
        <line x1="150" y1="510" x2="1450" y2="510" stroke="#6f8397" strokeWidth="1" />
        <rect data-bs="night" x="150" y="280" width="1300" height="270" fill="#0d1726" opacity="0.88" />
      </g>

      {/* Frames */}
      <g data-bs="frames" stroke={C.timber} strokeWidth="2.2" fill="none">
        {framing.studs.map(([x1, y1, x2, y2], i) => (
          <line key={i} data-bs-stud x1={x1} y1={y1} x2={x2} y2={y2} />
        ))}
        <g data-bs-frame-detail>
          {framing.nogs.map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="1.8" />
          ))}
          {framing.lintels.map((r, i) => (
            <rect key={i} x={r.x0} y={r.y0} width={r.x1 - r.x0} height={r.y1 - r.y0} fill={C.timber} stroke="none" />
          ))}
          {structures.map((s) => (
            <line key={s.id} x1={s.x0} y1={FFL - 1.5} x2={s.x1} y2={FFL - 1.5} strokeWidth="3" />
          ))}
          {links.map((l) => (
            <line key={l.id} x1={l.x0} y1={l.top + 2} x2={l.x1} y2={l.top + 2} strokeWidth="4" />
          ))}
        </g>
        {rafters.map((d, i) => (
          <path key={i} data-bs-draw d={d} pathLength={1} strokeDasharray="1" strokeWidth="5" strokeLinejoin="miter" />
        ))}
      </g>

      {/* Wiring (rough-in) */}
      <g data-bs="wiring" fill="none" stroke={C.cable} strokeWidth="1.6" strokeLinejoin="round">
        {[
          "M421 478V438H172V494",
          "M421 506V534H204V528",
          "M310 438V352",
          "M432 492H452V456H682V404H800V306",
          "M682 456V520",
          "M965 404H1150V440H1290V352",
          "M1290 440H1428V494",
          "M1065 446V452",
          "M1150 440V530H1168",
        ].map((d, i) => (
          <path key={i} data-bs-draw d={d} pathLength={1} strokeDasharray="1" />
        ))}
        <g data-bs-boxes fill={C.cable} stroke="none">
          <rect x="410" y="478" width="22" height="30" rx="1" />
          {[[168, 494], [200, 526], [678, 518], [1424, 494], [1164, 526]].map(([x, y], i) => (
            <rect key={i} x={x} y={y} width="8" height="11" rx="1" />
          ))}
          {[[310, 350], [800, 304], [1290, 350]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="4" />
          ))}
        </g>
      </g>

      {/* Gib board */}
      {structures.map((s) => (
        <g key={s.id} data-bs="gib" clipPath={`url(#bs-gibclip-${s.id})`}>
          <g clipPath={`url(#bs-wall-${s.id})`}>
            <rect x={s.x0} y="200" width={s.x1 - s.x0} height="360" fill={C.gib} />
            <g stroke={C.joint} strokeWidth="1">
              {joints
                .filter(([x1, , x2]) => x1 >= s.x0 && x2 <= s.x1 && !(x1 === s.x0 && x2 === s.x0))
                .map(([x1, y1, x2, y2], i) => (
                  <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
                ))}
            </g>
          </g>
        </g>
      ))}

      {/* Paint and finishing */}
      {structures.map((s) => (
        <g key={s.id} data-bs="paint" clipPath={`url(#bs-paintclip-${s.id})`}>
          <path d={s.path + holesFor(s.id)} fillRule="evenodd" fill={C.paint} />
        </g>
      ))}
      <g data-bs="fireplace">
        <rect x="638" y={roofY(mPav, 638) + 2} width="44" height={FFL - roofY(mPav, 638) - 2} fill={C.feature} />
        <rect x="648" y="500" width="24" height="30" fill="#1b212b" />
        <rect x="644" y="530" width="32" height="4" fill="#5c6575" />
      </g>
      <g data-bs="curtains" stroke={C.joint} strokeWidth="1.2" fill="#e7dfd2">
        <path d="M222 456h16v92h-16z" />
        <path d="M382 456h16v92h-16z" />
        <path d="M226 460v86M230 460v86M234 460v86M386 460v86M390 460v86M394 460v86" fill="none" />
      </g>

      {/* Roof on, closed in: roof and walls in section, window frames, chimney */}
      <g data-bs="roof">
        {pavs.map((p) => (
          <path
            key={p.id}
            data-bs-draw
            pathLength={1}
            strokeDasharray="1"
            d={`M${p.x0 - 18} ${p.eave + 18 * PITCH - 7}L${mid(p)} ${ridge(p) - 8}L${p.x1 + 18} ${p.eave + 18 * PITCH - 7}`}
            fill="none"
            stroke={C.poche}
            strokeWidth="14"
            strokeLinejoin="miter"
            strokeMiterlimit="8"
          />
        ))}
        <g data-bs-walls fill={C.poche}>
          {pavs.map((p) => (
            <g key={p.id}>
              <rect x={p.x0} y={p.eave - 2} width="9" height={FFL - p.eave + 2} />
              <rect x={p.x1 - 9} y={p.eave - 2} width="9" height={FFL - p.eave + 2} />
            </g>
          ))}
          {links.map((l) => (
            <rect key={l.id} x={l.x0 - 4} y={l.top - 12} width={l.x1 - l.x0 + 8} height="12" />
          ))}
          <rect data-bs-chimney x="644" y="238" width="32" height={roofY(mPav, 644) - 238} />
          <rect x="640" y="232" width="40" height="7" />
        </g>
        <g data-bs-frames fill="none" stroke={C.poche} strokeWidth="2.5">
          {Object.values(openings)
            .flat()
            .map((o, i) => (
              <path key={i} d={rectPath(o) + (o.x1 - o.x0 > 120 ? `M${(o.x0 + o.x1) / 2} ${o.y0}V${o.y1}` : "")} />
            ))}
          <path d={glazePath} />
          {[745, 800, 855, 910].map((x) => (
            <line key={x} x1={x} y1={FFL} x2={x} y2={roofY(mPav, x) + 16} />
          ))}
          <line x1={GLAZE.x0} y1={mPav.eave + 4} x2={GLAZE.x1} y2={mPav.eave + 4} />
        </g>
      </g>

      {/* Furniture */}
      <g data-bs="furniture" stroke={C.navy} strokeWidth="1.4" fill={C.fabric} strokeLinejoin="round">
        {/* bedroom */}
        <g data-bs-item>
          <rect x="214" y="486" width="10" height="62" />
          <rect x="224" y="520" width="146" height="28" />
          <rect x="224" y="508" width="146" height="12" fill="#f4efe6" />
          <ellipse cx="244" cy="503" rx="15" ry="6" fill="#f4efe6" />
          <path d="M290 508c20 6 50 6 80 0" fill="none" />
        </g>
        <g data-bs-item>
          <rect x="380" y="520" width="24" height="28" />
          <path d="M392 520V502M384 502h16l-4-14h-8z" />
        </g>
        {/* hall */}
        <g data-bs-item>
          <rect x="508" y="528" width="20" height="20" />
          <path d="M518 528c-14-10-16-26-8-40M518 528c12-12 14-26 6-38M518 528c2-14 4-28-2-42" fill="none" />
        </g>
        {/* living */}
        <g data-bs-item>
          <rect x="700" y="545" width="250" height="3" fill={C.navy} stroke="none" opacity="0.35" />
          <rect x="708" y="496" width="118" height="24" rx="6" />
          <rect x="708" y="518" width="118" height="30" rx="3" />
          <rect x="702" y="508" width="13" height="40" rx="3" />
          <rect x="820" y="508" width="13" height="40" rx="3" />
        </g>
        <g data-bs-item>
          <path d="M852 528h52M858 528v20M898 528v20" fill="none" />
          <rect x="852" y="525" width="52" height="5" />
        </g>
        <g data-bs-item>
          <rect x="916" y="508" width="38" height="20" rx="5" />
          <rect x="912" y="524" width="46" height="24" rx="3" />
        </g>
        <g data-bs-item>
          <path d="M982 548V468c0-8 8-12 14-8" fill="none" />
          <path d="M988 462h18l-4 10h-10z" />
        </g>
        <g data-bs-item>
          <path d="M800 306V438" fill="none" strokeWidth="1" />
          <path d="M786 452a14 14 0 0 1 28 0z" />
        </g>
        {/* kitchen */}
        <g data-bs-item>
          <rect x="1020" y="512" width="92" height="36" />
          <rect x="1016" y="506" width="100" height="6" fill="#f4efe6" />
          <path d="M1045 446v22M1085 446v22" fill="none" strokeWidth="1" />
          <path d="M1037 476a8 8 0 0 1 16 0zM1077 476a8 8 0 0 1 16 0z" />
        </g>
        {/* dining */}
        <g data-bs-item>
          <rect x="1210" y="512" width="140" height="5" />
          <path d="M1222 517v31M1338 517v31" fill="none" />
          <path d="M1196 548v-20h14v20M1196 528v-26M1364 548v-20h-14v20M1364 528v-26" fill="none" />
          <path d="M1290 352V466" fill="none" strokeWidth="1" />
          <path d="M1270 480l8-14h24l8 14z" />
        </g>
      </g>

      {/* Moving in: warm interior light */}
      <g data-bs="lights" pointerEvents="none" clipPath="url(#bs-interior)">
        {structures.map((s) => (
          <path key={s.id} d={s.path} fill={C.warm} opacity="0.16" />
        ))}
        {[
          [310, 362, 90],
          [800, 452, 140],
          [1290, 480, 120],
          [1065, 476, 70],
          [392, 495, 50],
          [997, 468, 60],
          [660, 516, 46],
        ].map(([cx, cy, r], i) => (
          <circle key={i} data-bs-glow cx={cx} cy={cy} r={r} fill="url(#bs-glow)" />
        ))}
      </g>

      {/* People */}
      <g data-bs="people" fill={C.navy}>
        <g data-bs-item>
          <circle cx="872" cy="477" r="7" />
          <path d="M864 488h16l3 30h-5l-1 30h-5l-1-26-1 26h-5l-1-30h-5z" />
        </g>
        <g data-bs-item>
          <circle cx="896" cy="481" r="6.5" />
          <path d="M889 491h14l4 28h-6v29h-5l-1-24-1 24h-5v-29h-6z" />
        </g>
        <g data-bs-item>
          <circle cx="1252" cy="500" r="5" />
          <path d="M1247 508h10l2 20h-3v20h-4l-.5-14-.5 14h-4v-20h-3z" />
        </g>
        <g data-bs-item>
          <path d="M600 548v-14c0-4 4-6 10-6h16l4-6h6l-2 8 3 6-5 2v10h-4v-8h-20v8z" />
        </g>
      </g>

      {/* Landscape */}
      <g data-bs="landscape">
        <g stroke={C.line} strokeWidth="1" opacity="0.55">
          {grass.map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
          ))}
        </g>
        <g fill="none" stroke={C.line} strokeWidth="1.4">
          <path d={`M590 ${FFL + 1}H1012V${FFL + 9}H590Z`} fill={C.poche} />
          <path d="M760 560l-10 14h120l-10-14" />
          <path d="M748 574l-12 16h144l-12-16" />
        </g>
        <g data-bs-tree>
          <path d="M90 560V380M90 470l-24-40M90 440l22-44M90 410l-16-30M90 500l20-28" stroke={C.line} strokeWidth="2" fill="none" />
          {Array.from({ length: 26 }, (_, i) => (
            <circle key={i} cx={90 + Math.sin(i * 2.4) * 30} cy={400 + Math.cos(i * 1.7) * 34 - (i % 5) * 6} r={2.4} fill={C.line} />
          ))}
        </g>
        <g data-bs-tree>
          <path d="M1530 560V468" stroke={C.line} strokeWidth="3" fill="none" />
          <circle cx="1530" cy="440" r="40" fill={C.poche} stroke={C.line} strokeWidth="1.4" />
          <circle cx="1504" cy="462" r="24" fill={C.poche} stroke={C.line} strokeWidth="1.4" />
          <circle cx="1556" cy="458" r="26" fill={C.poche} stroke={C.line} strokeWidth="1.4" />
        </g>
        <g data-bs-shrubs fill={C.poche} stroke={C.line} strokeWidth="1.2">
          {shrubs.map(({ x, r }, i) => (
            <path key={i} d={`M${x - r} ${GROUND}a${r} ${r} 0 0 1 ${r * 2} 0z`} />
          ))}
        </g>
      </g>

      {/* Set out: pegs, string line, dimensions */}
      <g data-bs="pegs" data-bs-setout fill={C.timber}>
        {[150, 470, 600, 1000, 1130, 1450].map((x) => (
          <rect key={x} data-bs-peg x={x - 1.5} y={GROUND - 16} width="3" height="22" />
        ))}
      </g>
      <line data-bs="string" data-bs-setout x1="120" y1={GROUND - 4} x2="1480" y2={GROUND - 4} stroke={C.cable} strokeWidth="1" strokeDasharray="6 4" />
      <g data-bs="dims" data-bs-setout stroke={C.faint} fill={C.faint} strokeWidth="1">
        <line x1="150" y1="606" x2="1450" y2="606" />
        {[150, 470, 600, 1000, 1130, 1450].map((x) => (
          <line key={x} x1={x - 4} y1="610" x2={x + 4} y2="602" />
        ))}
        {[
          [150, 470],
          [470, 600],
          [600, 1000],
          [1000, 1130],
          [1130, 1450],
        ].map(([a, b]) => (
          <text key={a} x={(a + b) / 2} y="598" textAnchor="middle" stroke="none" className="font-[family-name:var(--font-cond)] text-[13px] tracking-[0.12em]">
            {String((b - a) * 25)}
          </text>
        ))}
      </g>

    </>
  );
});

/* ---------- Scroll story ---------- */

export function BuildStory({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLElement>(null);
  const [stage, setStage] = useState(buildStages.length - 1);
  const [animated, setAnimated] = useState(false);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const root = ref.current!;
      const q = (s: string) => root.querySelectorAll<SVGElement>(s);
      const one = (s: string) => q(s);
      setAnimated(true);
      setStage(0);

      const tl = gsap.timeline({
        defaults: { ease: "power2.out", duration: 0.5 },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => `+=${window.innerHeight * 5.5}`,
          scrub: 0.7,
          pin: root.querySelector<HTMLElement>("[data-bs-pin]"),
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => setStage(Math.min(buildStages.length - 1, Math.floor(self.progress * buildStages.length))),
        },
      });

      // 1 Set out
      tl.from(q("[data-bs-peg]"), { scaleY: 0, transformOrigin: "50% 100%", stagger: 0.05, duration: 0.3 }, 0.05)
        .from(one('[data-bs="string"]'), { scaleX: 0, transformOrigin: "0% 50%", duration: 0.5 }, 0.25)
        .from(one('[data-bs="dims"]'), { opacity: 0, duration: 0.3 }, 0.55);
      // 2 Slab
      tl.from(q("[data-bs-slabclip]"), { attr: { width: 0 }, duration: 0.8, ease: "power1.inOut" }, 1.05)
        .to([...q("[data-bs-peg]"), ...one('[data-bs="string"]')], { opacity: 0, duration: 0.25 }, 1.75);
      // 3 Frames
      tl.from(q("[data-bs-stud]"), { scaleY: 0, transformOrigin: "50% 100%", stagger: { amount: 0.55 }, duration: 0.25 }, 2.05)
        .from(q("[data-bs-frame-detail]"), { opacity: 0, duration: 0.25 }, 2.45)
        .from(q('[data-bs="frames"] [data-bs-draw]'), { strokeDashoffset: 1, stagger: 0.1, duration: 0.35 }, 2.55);
      // 4 Roof on, closed in
      tl.from(q('[data-bs="roof"] [data-bs-draw]'), { strokeDashoffset: 1, stagger: 0.1, duration: 0.4 }, 3.05)
        .from(q("[data-bs-walls]"), { opacity: 0, duration: 0.3 }, 3.3)
        .from(q("[data-bs-chimney]"), { scaleY: 0, transformOrigin: "50% 100%", duration: 0.3 }, 3.45)
        .from(q('[data-bs="glass"], [data-bs-frames]'), { opacity: 0, duration: 0.35 }, 3.5);
      // 5 Wiring
      tl.from(q('[data-bs="wiring"] [data-bs-draw]'), { strokeDashoffset: 1, stagger: 0.06, duration: 0.45 }, 4.05)
        .from(q("[data-bs-boxes]"), { opacity: 0, duration: 0.25 }, 4.5);
      // 6 Gib
      tl.from(q("[data-bs-gibclip]"), { attr: { width: 0 }, stagger: 0.1, duration: 0.45, ease: "power1.inOut" }, 5.05);
      // 7 Paint and finishing
      tl.from(q("[data-bs-paintclip]"), { attr: { width: 0 }, stagger: 0.1, duration: 0.45, ease: "power1.inOut" }, 6.05)
        .from(one('[data-bs="fireplace"]'), { scaleY: 0, transformOrigin: "50% 100%", duration: 0.35 }, 6.35)
        .from(one('[data-bs="curtains"]'), { opacity: 0, duration: 0.3 }, 6.6);
      // 8 Furnished
      tl.from(q('[data-bs="furniture"] [data-bs-item]'), { opacity: 0, y: -10, stagger: 0.07, duration: 0.3 }, 7.05);
      // 9 Landscaped
      tl.to(one('[data-bs="dims"]'), { opacity: 0, duration: 0.25 }, 8.0)
        .from(one('[data-bs="hills"]'), { opacity: 0, duration: 0.4 }, 8.05)
        .from(one('[data-bs="landscape"]'), { opacity: 0, duration: 0.3 }, 8.1)
        .from(q("[data-bs-tree]"), { scale: 0, transformOrigin: "50% 100%", stagger: 0.12, duration: 0.45 }, 8.2)
        .from(q("[data-bs-shrubs] path"), { scale: 0, transformOrigin: "50% 100%", stagger: 0.03, duration: 0.3 }, 8.35);
      // 10 Moving in: dusk, lights on, people
      tl.from(one('[data-bs="sky"]'), { opacity: 0, duration: 0.45 }, 9.05)
        .from(one('[data-bs="night"]'), { opacity: 0, duration: 0.4 }, 9.1)
        .from(one('[data-bs="moon"]'), { opacity: 0, y: 12, duration: 0.4 }, 9.2)
        .from(one('[data-bs="lights"]'), { opacity: 0, duration: 0.3 }, 9.3)
        .from(q("[data-bs-glow]"), { scale: 0.4, transformOrigin: "50% 50%", stagger: 0.04, duration: 0.35 }, 9.3)
        .from(q('[data-bs="people"] [data-bs-item]'), { opacity: 0, x: -14, stagger: 0.08, duration: 0.3 }, 9.45)
        .to({}, { duration: 0.1 }, 9.9); // timeline is exactly 10 long: one unit per stage
    },
    { scope: ref }
  );

  const current = buildStages[stage];

  return (
    // Set-out marks are only part of the animated story; the finished drawing hides them.
    <section
      ref={ref}
      data-animated={animated || undefined}
      className={`relative bg-ink [&:not([data-animated])_[data-bs-setout]]:hidden ${className}`}
      aria-labelledby="build-story-title"
    >
      <div data-bs-pin className="relative flex min-h-svh flex-col overflow-hidden px-gutter pb-24 pt-[calc(var(--header-h)+3vh)] md:pb-32 lg:h-svh">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label mb-4 text-glow">How a home comes together</p>
            <h2 id="build-story-title" className="display text-[clamp(2.2rem,5vw,5rem)] text-paper">
              Set-out <span className="concrete-text">to moving in</span>
            </h2>
          </div>
          <p className="label text-stone">
            Drawn on Lacebark, Kinloch
          </p>
        </div>

        {/* The drawing. On phones it is cropped to the middle of the house. */}
        <div className="relative mt-6 aspect-[1.2] overflow-hidden sm:aspect-[2] lg:mt-4 lg:aspect-auto lg:min-h-0 lg:flex-1">
          <svg
            viewBox="0 200 1600 500"
            className="absolute left-1/2 top-0 h-full w-auto max-w-none -translate-x-1/2 lg:inset-0 lg:left-0 lg:w-full lg:translate-x-0"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label={`Illustration of a Maker Build home being built. Current stage: ${current.title}.`}
          >
            <Drawing />
          </svg>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:items-end">
          <div aria-live="polite">
            <p className="label mb-2 text-stone">
              {String(stage + 1).padStart(2, "0")} / {buildStages.length}
            </p>
            <p className="display text-[clamp(1.8rem,3vw,2.8rem)] text-paper">{current.title}</p>
            <p className="mt-2 max-w-md text-mist">{current.text}</p>
          </div>
          <ol className="grid grid-cols-5 gap-x-3 gap-y-3 lg:grid-cols-10">
            {buildStages.map((s, i) => (
              <li key={s.title} className="flex flex-col gap-2">
                <span className={`h-px w-full transition-colors duration-500 ${i <= stage ? "bg-paper" : "bg-paper/20"}`} />
                <span
                  className={`label text-[0.6rem] leading-snug transition-colors duration-500 ${
                    i === stage ? "text-paper" : animated ? "text-stone/70" : "text-stone"
                  }`}
                >
                  {s.title}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
