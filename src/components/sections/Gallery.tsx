import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Scroll";
import { Fill } from "@/components/ui/Picture";
import type { GalleryRow } from "@/content/types";

/** Editorial gallery: full-bleed, pairs, offset pairs and trios. */
export function Gallery({ rows }: { rows: GalleryRow[] }) {
  return (
    <div className="space-y-[clamp(1rem,3vw,3rem)]">
      {rows.map((row, r) => {
        if (row.layout === "full") {
          return (
            <Parallax key={r} className="h-[85svh] min-h-[420px] bg-ash" amount={8}>
              <Fill media={row.images[0]} sizes="100vw" />
            </Parallax>
          );
        }
        if (row.layout === "pair") {
          return (
            <Reveal key={r} className="grid gap-[clamp(1rem,3vw,3rem)] px-gutter md:grid-cols-2" stagger={0.12}>
              {row.images.map((m) => (
                <figure key={m.src} data-reveal className="relative aspect-[4/5] overflow-hidden bg-ash">
                  <Fill media={m} sizes="(min-width: 768px) 50vw, 100vw" />
                </figure>
              ))}
            </Reveal>
          );
        }
        if (row.layout === "offset") {
          return (
            <Reveal key={r} className="grid items-start gap-[clamp(1rem,3vw,3rem)] px-gutter md:grid-cols-12" stagger={0.15}>
              <figure data-reveal className="relative aspect-[5/4] overflow-hidden bg-ash md:col-span-7">
                <Fill media={row.images[0]} sizes="(min-width: 768px) 58vw, 100vw" />
              </figure>
              <figure data-reveal className="relative aspect-[4/5] overflow-hidden bg-ash md:col-span-4 md:col-start-9 md:mt-[30%]">
                <Fill media={row.images[1]} sizes="(min-width: 768px) 33vw, 100vw" />
              </figure>
            </Reveal>
          );
        }
        return (
          <Reveal key={r} className="grid gap-[clamp(1rem,3vw,3rem)] px-gutter sm:grid-cols-3" stagger={0.1}>
            {row.images.map((m) => (
              <figure key={m.src} data-reveal className="relative aspect-[3/4] overflow-hidden bg-ash">
                <Fill media={m} sizes="(min-width: 640px) 33vw, 100vw" />
              </figure>
            ))}
          </Reveal>
        );
      })}
    </div>
  );
}
