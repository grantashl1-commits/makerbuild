import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PaletteSwitch } from "@/components/layout/PaletteSwitch";
import { StartBadge } from "@/components/layout/StartBadge";
import { Cursor } from "@/components/motion/Cursor";
import { Preloader } from "@/components/motion/Preloader";
import { SmoothScroll } from "@/components/motion/SmoothScroll";

// The palette comparison control is for preview builds; the live site is faded navy.
const showPaletteSwitch = process.env.VERCEL_ENV !== "production";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <SmoothScroll>
      <a href="#main" className="label sr-only z-[90] bg-paper px-4 py-3 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <Preloader />
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <StartBadge />
      {showPaletteSwitch ? <PaletteSwitch /> : null}
      <Cursor />
      <div className="grain" aria-hidden />
    </SmoothScroll>
  );
}
