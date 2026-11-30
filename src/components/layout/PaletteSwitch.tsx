"use client";

import { useEffect, useState } from "react";

/**
 * Preview-only control for comparing the faded navy + bone direction with
 * the client's deep navy (#011B34) and the original charred-timber palette.
 * Everything is CSS variables, so the switch is instant. The choice is
 * remembered, and can be shared with ?palette=faded|deep|original.
 */
const options = [
  { id: "faded", label: "Faded navy", theme: "#1f3045" },
  { id: "deep", label: "#011B34", theme: "#011b34" },
  { id: "original", label: "Original", theme: "#0e0e0d" },
] as const;

type Id = (typeof options)[number]["id"];

export function PaletteSwitch() {
  const [palette, setPalette] = useState<Id>("faded");

  useEffect(() => {
    const p = document.documentElement.dataset.palette;
    setPalette(p === "original" || p === "deep" ? p : "faded");
  }, []);

  const choose = (id: Id) => {
    const root = document.documentElement;
    if (id === "faded") delete root.dataset.palette;
    else root.dataset.palette = id;
    try {
      localStorage.setItem("mb-palette", id);
    } catch {}
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", options.find((o) => o.id === id)!.theme);
    setPalette(id);
  };

  return (
    <div
      role="group"
      aria-label="Colour palette preview"
      className="palette-switch label fixed bottom-5 left-5 z-40 flex items-center gap-1 rounded-full border border-paper/25 bg-ink/70 p-1 text-[0.66rem] text-mist backdrop-blur-md"
    >
      <span className="hidden px-3 sm:inline">Preview</span>
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={palette === o.id}
          onClick={() => choose(o.id)}
          className="rounded-full px-3 py-2 transition-colors duration-500 hover:text-paper"
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
