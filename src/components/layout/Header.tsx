"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Mark, Wordmark } from "@/components/brand";
import { Icon } from "@/components/icons";
import { useLenis } from "@/components/motion/SmoothScroll";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { settings } from "@/content/site";
import { nav } from "./nav";

export function Header() {
  const pathname = usePathname();
  const lenis = useLenis();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [preview, setPreview] = useState<string>(nav[0].image);
  const menuRef = useRef<HTMLDivElement>(null);

  // Hide on the way down, return on the way up.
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
    if (prefersReducedMotion()) {
      gsap.set(el, { autoAlpha: open ? 1 : 0, clipPath: "inset(0 0 0% 0)" });
      return;
    }
    if (open) {
      gsap.set(el, { autoAlpha: 1 });
      gsap.fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1, ease: "expo.inOut" });
      gsap.fromTo(
        el.querySelectorAll("[data-menu-item]"),
        { yPercent: 110 },
        { yPercent: 0, duration: 1.1, stagger: 0.06, delay: 0.35, ease: "expo.out" }
      );
      gsap.fromTo(el.querySelectorAll("[data-menu-fade]"), { opacity: 0 }, { opacity: 1, duration: 1, delay: 0.6 });
    } else {
      gsap.to(el, { clipPath: "inset(0 0 100% 0)", duration: 0.8, ease: "expo.inOut", onComplete: () => gsap.set(el, { autoAlpha: 0 }) });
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
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,backdrop-filter] duration-700 ease-[var(--ease-out-expo)] ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${solid && !open ? "bg-ink/70 backdrop-blur-md" : "bg-transparent"}`}
      >
        <div className="flex h-[var(--header-h)] items-center justify-between px-gutter">
          <Link href="/" className="group flex items-center gap-3 text-paper" aria-label="Maker Build home">
            <Mark className="h-7 w-auto transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-0.5" />
            <Wordmark className="hidden h-[0.8rem] w-auto sm:block" />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
            {nav.slice(0, 5).map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`label ulink pb-1 text-[0.82rem] transition-colors ${
                  pathname.startsWith(n.href) ? "text-paper" : "text-mist hover:text-paper"
                }`}
              >
                {n.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="label group flex items-center gap-3 border border-paper/30 px-5 py-3 text-[0.82rem] text-paper transition-colors duration-500 hover:border-paper hover:bg-paper hover:text-ink"
            >
              Start a project
              <Icon name="arrow" size={16} className="transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="label flex items-center gap-3 text-paper lg:hidden"
            aria-expanded={open}
            aria-controls="site-menu"
          >
            <span>{open ? "Close" : "Menu"}</span>
            <Icon name={open ? "close" : "menu"} size={22} />
          </button>
        </div>
      </header>

      <div
        id="site-menu"
        ref={menuRef}
        className="woodgrain invisible fixed inset-0 z-40 flex opacity-0 lg:hidden"
        style={{ clipPath: "inset(0 0 100% 0)" }}
        aria-hidden={!open}
      >
        <div className="relative hidden w-2/5 overflow-hidden md:block" data-menu-fade>
          <Image key={preview} src={preview} alt="" fill sizes="40vw" className="object-cover opacity-70" />
        </div>
        <div className="gridlines flex flex-1 flex-col justify-between px-gutter pb-10 pt-[calc(var(--header-h)+4vh)]">
          <nav aria-label="Mobile">
            <ul className="space-y-1">
              {nav.map((n, i) => (
                <li key={n.href} className="overflow-hidden">
                  <Link
                    href={n.href}
                    data-menu-item
                    tabIndex={open ? 0 : -1}
                    onMouseEnter={() => setPreview(n.image)}
                    className="display flex items-baseline gap-4 text-[clamp(2.6rem,11vw,5rem)] text-paper"
                  >
                    <span className="label text-[0.7rem] text-stone">0{i + 1}</span>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div data-menu-fade className="grid gap-6 text-mist sm:grid-cols-2">
            <div className="space-y-1">
              <p className="label text-stone">Talk to us</p>
              <a href={`tel:${settings.phoneHref}`} className="block text-lg text-paper" tabIndex={open ? 0 : -1}>
                {settings.phone}
              </a>
              <a href={`mailto:${settings.email}`} className="block text-lg text-paper" tabIndex={open ? 0 : -1}>
                {settings.email}
              </a>
            </div>
            <div className="flex items-end gap-4 sm:justify-end">
              <a href={settings.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="text-paper" tabIndex={open ? 0 : -1}>
                <Icon name="facebook" size={26} />
              </a>
              <a href={settings.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="text-paper" tabIndex={open ? 0 : -1}>
                <Icon name="instagram" size={26} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
