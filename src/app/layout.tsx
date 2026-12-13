import "@fontsource/barlow/300.css";
import "@fontsource/barlow/400.css";
import "@fontsource/barlow/500.css";
import "@fontsource/barlow-condensed/300.css";
import "@fontsource/barlow-condensed/400.css";
import "@fontsource/barlow-condensed/500.css";
import "@fontsource/barlow-condensed/600.css";
import "./globals.css";

import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { settings } from "@/content/site";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.makerbuild.co.nz";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Maker Build | Award-winning builders, Kinloch + Taupō",
    template: "%s | Maker Build",
  },
  description: settings.description,
  openGraph: {
    type: "website",
    siteName: "Maker Build",
    locale: "en_NZ",
    images: [{ url: "/media/projects/lacebark/02.jpg", width: 1914, height: 1320 }],
  },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#1f3045",
};

// The palette comparison (?palette=faded|deep|original, remembered) is for
// preview builds only; the live site is always the faded navy palette.
const paletteChoice = process.env.VERCEL_ENV === "production"
  ? ""
  : `try{var q=new URLSearchParams(location.search).get('palette');if(q==='original'||q==='deep'||q==='faded')localStorage.setItem('mb-palette',q);var v=localStorage.getItem('mb-palette');if(v==='original'||v==='deep')d.setAttribute('data-palette',v)}catch(e){}`;

// Runs before first paint: flags JS (so reveal states apply without a flash),
// applies the preview palette choice,
// and skips the intro panel for return visits in the same session.
// Safety net: if the app hasn't started within 8s (blocked or failed scripts),
// drop back to the plain, fully visible page instead of leaving the intro up.
const boot = `(function(){var d=document.documentElement;d.classList.add('js');${paletteChoice}try{if(sessionStorage.getItem('mb-intro')==='1')d.classList.add('intro-seen')}catch(e){}setTimeout(function(){if(!window.__mbReady){d.classList.remove('js');d.classList.add('no-app');document.querySelectorAll('[data-preloader]').forEach(function(e){e.remove()})}},8000)})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-NZ" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        {/* Photo grade for the navy palettes: blacks lift to navy, whites warm
            to bone, slightly less saturation. One colour matrix, so it's cheap. */}
        <svg aria-hidden width="0" height="0" className="absolute">
          <filter id="grade-faded" colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values="0.7335 0.1245 0.0126 0 0.0863  0.0332 0.7359 0.0113 0 0.1490  0.0278 0.0937 0.5334 0 0.2275  0 0 0 1 0" />
          </filter>
          <filter id="grade-deep" colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values="0.7977 0.1196 0.0121 0 0.0275  0.0314 0.7776 0.0107 0 0.1098  0.0261 0.0878 0.5684 0 0.2000  0 0 0 1 0" />
          </filter>
        </svg>
        {children}
      </body>
    </html>
  );
}
