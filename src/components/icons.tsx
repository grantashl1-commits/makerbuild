// Maker Build icon set.
//
// Drawn on a 24px grid to match the logo: straight strokes only, mitred
// corners, square ends, and the same ~60 degree peaks and parallel
// diagonals that make up the "M" mark. No third-party icon fonts.

import type { SVGProps } from "react";

const paths = {
  arrow: <path d="M2.5 12H20M14 8.5l6.5 3.5L14 15.5" />,
  arrowUpRight: <path d="M6 18L18 6M9.5 5.5H18.5V14.5" />,
  arrowDown: <path d="M12 3v17M8.5 14l3.5 6.5 3.5-6.5" />,
  arrowLeft: <path d="M21.5 12H4M10 8.5L3.5 12l6.5 3.5" />,
  menu: <path d="M3 8.5h18M9 15.5h12" />,
  close: <path d="M5 5l14 14M19 5L5 19" />,
  plus: <path d="M12 4v16M4 12h16" />,
  minus: <path d="M4 12h16" />,
  play: <path d="M7 4.5v15l13-7.5z" />,
  peak: <path d="M2.5 19.5L12 4l9.5 15.5zM8.2 19.5L12 13.2l3.8 6.3" />,
  // Design + Build: a drafting set-square with a pencil line along its edge.
  design: (
    <>
      <path d="M3.5 20.5V5l15.5 15.5z" />
      <path d="M7.5 16.5v-4.3l4.3 4.3z" />
      <path d="M14 3.5l6.5 6.5M3.5 8.5h1.8M3.5 12h1.8" />
    </>
  ),
  // Renovation + Addition: an existing gable with a new gable added alongside.
  renovate: (
    <>
      <path d="M1.5 20.5L8.5 8l7 12.5z" />
      <path d="M12.6 15.4l3-5.4 7 10.5h-4.7" strokeDasharray="2.2 1.8" />
      <path d="M6.2 20.5v-4h4.6v4" />
    </>
  ),
  // Award: a peak set on a ribbon, tails cut on the logo's diagonal.
  award: (
    <>
      <path d="M12 2.5l7.5 13H4.5z" />
      <path d="M12 7.6l3.6 6.2H8.4z" />
      <path d="M7.5 15.5l-2.5 6 3-1.2 1.3 2.2 2.2-7M16.5 15.5l2.5 6-3-1.2-1.3 2.2-2.2-7" />
    </>
  ),
  phone: (
    <>
      <path d="M7 2.5h10v19H7z" />
      <path d="M10.5 18.5h3" />
    </>
  ),
  mail: (
    <>
      <path d="M2.5 5.5h19v13h-19z" />
      <path d="M2.5 5.5L12 13l9.5-7.5" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21.5L3.5 6h17z" />
      <path d="M12 9.2l-2.7 4.8h5.4z" />
    </>
  ),
  quote: (
    <>
      <path d="M4.5 5.5H10L6.5 18.5H1z" />
      <path d="M15 5.5h5.5L17 18.5h-5.5z" />
    </>
  ),
  facebook: (
    <>
      <path d="M3 3h18v18H3z" />
      <path d="M16 7.5h-2.5v13.5M10 12h6.5" />
    </>
  ),
  // Social marks keep their real shapes so they are recognised at a glance.
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.2 6.8h.01" strokeWidth="2.4" strokeLinecap="round" />
    </>
  ),
  sound: <path d="M3.5 9.5h4l5-4.5v14l-5-4.5h-4zM16 9l2.5 3-2.5 3M19.5 6.5L22 12l-2.5 5.5" />,
  muted: <path d="M3.5 9.5h4l5-4.5v14l-5-4.5h-4zM16 9.5l5 5M21 9.5l-5 5" />,
  expand: <path d="M3.5 9V3.5H9M15 3.5h5.5V9M20.5 15v5.5H15M9 20.5H3.5V15" />,
  check: <path d="M4 12.5l5 5L20.5 6" />,
  // Spec sheet counts. Bed: headboard, mattress and pillow in side view.
  bed: <path d="M2.5 5.5v14M2.5 15.5h19v4M9 11.5h12.5v4M4.8 15.5v-3h2.8v3" />,
  // Bath: a tub on square feet, with the tap rising from its rim.
  bath: <path d="M2.5 11.5h19M4 11.5v5l2 2.5h12l2-2.5v-5M6.5 11.5v-7h4v2.2M7 19.8l-1 1.7M17 19.8l1 1.7" />,
  // Living: a low sofa with square arms.
  living: <path d="M5 12V7.5h14V12M2.5 10.5h3.5v4h12v-4h3.5v7.5h-19zM4.5 18v2.5M19.5 18v2.5" />,
  // Garaging: a gable with a sectional door.
  garage: <path d="M2.5 20.5v-11L12 3.5l9.5 6v11M6.5 20.5v-8.5h11v8.5M6.5 14.8h11M6.5 17.6h11" />,
} as const;

export type IconName = keyof typeof paths;

export function Icon({
  name,
  size = 24,
  strokeWidth = 1.5,
  title,
  ...rest
}: { name: IconName; size?: number; strokeWidth?: number; title?: string } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="square"
      strokeLinejoin="miter"
      strokeMiterlimit={10}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {paths[name]}
    </svg>
  );
}
