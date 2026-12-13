"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Mark, MarkLine, Shape, Wordmark } from "@/components/brand";
import { WORD_JOST } from "@/components/brand-line";
import { Icon } from "@/components/icons";
import { useLenis } from "@/components/motion/SmoothScroll";
import { settings } from "@/content/site";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { nav } from "./nav";

/** Live Kinloch time, a quiet local touch in the header. */
function KinlochTime({ className = "" }: { className?: string }) {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-NZ", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Pacific/Auckland" });
    const tick = () => setT(f.format(new Date()));
    tick();
    const id = window.setInterval(tick, 20_000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <p className={`label hidden items-center gap-3 text-[0.72rem] text-mist md:flex ${className}`} aria-label="Local time in Kinloch">
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inset-0 animate-ping rounded-full bg-glow/60" />
        <span className="relative h-1.5 w-1.5 rounded-full bg-glow" />
      </span>
      Kinloch, NZ <span className="tabular-nums text-paper">{t || "--:--"}</span>
    </p>
  );
}

export function Header() {
  const pathname = usePathname();
  const lenis = useLenis();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [preview, setPreview] = useState<string>(nav[0].image);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 40);
      if (Math.abs(y - last) > 6) setHidden(y > last && y > 240);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const el = menuRef.current;
    if (!el) return;
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
    const panels = el.querySelectorAll("[data-menu-panel]");
    if (prefersReducedMotion()) {
      gsap.set(el, { autoAlpha: open ? 1 : 0 });
      gsap.set(panels, { yPercent: 0 });
      return;
    }
    if (open) {
      gsap.set(el, { autoAlpha: 1 });
      // Two timber "boards" slide in from opposite edges, then the links rise.
      gsap.fromTo(panels, { yPercent: (i) => (i ? 100 : -100) }, { yPercent: 0, duration: 1, ease: "expo.inOut", stagger: 0.06 });
      gsap.fromTo(el.querySelectorAll("[data-menu-item]"), { yPercent: 120 }, { yPercent: 0, duration: 1.2, stagger: 0.05, delay: 0.45, ease: "expo.out" });
      gsap.fromTo(el.querySelectorAll("[data-menu-fade]"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, delay: 0.7, stagger: 0.08 });
      gsap.fromTo("[data-menu-frame]", { clipPath: "inset(100% 0% 0% 0%)" }, {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 1.4,
        delay: 0.5,
        ease: "expo.inOut",
      });
    } else {
      gsap.to(panels, {
        yPercent: (i) => (i ? 100 : -100),
        duration: 0.8,
        ease: "expo.inOut",
        onComplete: () => gsap.set(el, { autoAlpha: 0 }),
      });
    }
  }, [open, lenis]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color] duration-700 ease-[var(--ease-out-expo)] ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${solid && !open ? "bg-ink/60 backdrop-blur-md" : "bg-transparent"}`}
      >
        <div className="grid h-[var(--header-h)] grid-cols-[1fr_auto_1fr] items-center px-gutter">
          <Link href="/" className={`group flex w-fit items-center gap-3 text-paper ${open ? "on-bone" : ""}`} aria-label="Maker Build home">
            <Mark className="original-only h-7 w-auto transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-0.5" />
            <Wordmark className="original-only hidden h-[0.8rem] w-auto sm:block" />
            <MarkLine className="navy-only h-8 w-auto transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-0.5" />
            <Shape shape={WORD_JOST} className="navy-only ml-1 hidden h-[0.62rem] w-auto sm:block" />
          </Link>

          <KinlochTime className={open ? "on-bone" : ""} />

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className={`group col-start-3 flex items-center gap-4 justify-self-end text-paper ${open ? "on-bone-mobile" : ""}`}
            aria-expanded={open}
            aria-controls="site-menu"
          >
            {/* Both words share one grid cell, so the box fits the longer one. */}
            <span className="label relative grid h-4 justify-items-end overflow-hidden text-[0.82rem]">
              <span className={`col-start-1 row-start-1 transition-transform duration-700 ease-[var(--ease-out-expo)] ${open ? "-translate-y-full" : ""}`}>Menu</span>
              <span className={`col-start-1 row-start-1 transition-transform duration-700 ease-[var(--ease-out-expo)] ${open ? "translate-y-0" : "translate-y-full"}`}>
                Close
              </span>
            </span>
            {/* Two peaks from the logo that fold into a cross. */}
            <svg viewBox="0 0 32 20" className="h-5 w-8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="miter" aria-hidden>
              <path
                className="transition-[d] duration-700 ease-[var(--ease-out-expo)]"
                d={open ? "M7 2 L25 18 L25 18" : "M1 18 L10 3 L19 18"}
                style={{ d: `path("${open ? "M7 2 L25 18 L25 18" : "M1 18 L10 3 L19 18"}")` } as CSSProperties}
              />
              <path
                className="transition-[d] duration-700 ease-[var(--ease-out-expo)]"
                d={open ? "M7 18 L25 2 L25 2" : "M13 18 L22 3 L31 18"}
                style={{ d: `path("${open ? "M7 18 L25 2 L25 2" : "M13 18 L22 3 L31 18"}")` } as CSSProperties}
              />
            </svg>
          </button>
        </div>
      </header>

      <div id="site-menu" ref={menuRef} className="invisible fixed inset-0 z-40 opacity-0" aria-hidden={!open}>
        <div data-menu-panel className="woodgrain absolute inset-y-0 left-0 w-full lg:w-[62%]" />
        <div data-menu-panel className="absolute inset-y-0 right-0 hidden w-[38%] bg-char lg:block" />

        <div className="relative grid h-full lg:grid-cols-[62%_38%]">
          <div className="on-bone flex flex-col justify-between px-gutter pb-8 pt-[calc(var(--header-h)+5vh)]">
            <nav aria-label="Main">
              <ul>
                {nav.map((n, i) => {
                  const active = pathname.startsWith(n.href);
                  return (
                    <li key={n.href} className="overflow-hidden">
                      <Link
                        href={n.href}
                        data-menu-item
                        tabIndex={open ? 0 : -1}
                        onMouseEnter={() => setPreview(n.image)}
                        onFocus={() => setPreview(n.image)}
                        className="group flex items-baseline gap-5 py-1"
                      >
                        <span className="label w-8 text-[0.7rem] text-stone">0{i + 1}</span>
                        <span
                          className={`display text-[clamp(3rem,8.5vw,7.5rem)] leading-[0.92] transition-[letter-spacing,color] duration-700 ease-[var(--ease-out-expo)] group-hover:tracking-[0.02em] ${
                            active ? "concrete-text" : "hover-concrete text-paper"
                          }`}
                        >
                          {n.label}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <div data-menu-fade className="grid gap-6 pt-10 text-mist sm:grid-cols-3">
              <div>
                <p className="label mb-2 text-stone">Call</p>
                <a href={`tel:${settings.phoneHref}`} className="ulink text-lg text-paper" tabIndex={open ? 0 : -1}>
                  {settings.phone}
                </a>
              </div>
              <div>
                <p className="label mb-2 text-stone">Email</p>
                <a href={`mailto:${settings.email}`} className="ulink text-lg text-paper" tabIndex={open ? 0 : -1}>
                  {settings.email}
                </a>
              </div>
              <div className="flex items-end gap-4">
                <a href={settings.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="text-paper" tabIndex={open ? 0 : -1}>
                  <Icon name="facebook" size={24} />
                </a>
                <a href={settings.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="text-paper" tabIndex={open ? 0 : -1}>
                  <Icon name="instagram" size={24} />
                </a>
              </div>
            </div>
          </div>

          {/* Preview of the hovered page, revealed from the base up in a plain frame. */}
          <div className="relative hidden items-center justify-center p-[6vh] lg:flex">
            <div data-menu-frame className="relative aspect-[4/5] w-full max-w-[30rem] overflow-hidden">
              <Image key={preview} src={preview} alt="" fill sizes="30vw" className="animate-[menuimg_1.2s_var(--ease-out-expo)] object-cover" />
            </div>
            <p data-menu-fade className="label absolute bottom-8 left-0 right-0 text-center text-stone">
              Award-winning builders / Kinloch + Taupō
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
