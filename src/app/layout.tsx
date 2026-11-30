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
  themeColor: "#0e0e0d",
};

// Runs before first paint: flags JS (so reveal states apply without a flash)
// and skips the intro panel for return visits in the same session.
// Safety net: if the app hasn't started within 8s (blocked or failed scripts),
// drop back to the plain, fully visible page instead of leaving the intro up.
const boot = `(function(){var d=document.documentElement;d.classList.add('js');try{if(sessionStorage.getItem('mb-intro')==='1')d.classList.add('intro-seen')}catch(e){}setTimeout(function(){if(!window.__mbReady){d.classList.remove('js');d.classList.add('no-app');document.querySelectorAll('[data-preloader]').forEach(function(e){e.remove()})}},8000)})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-NZ" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
