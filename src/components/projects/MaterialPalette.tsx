import { Reveal } from "@/components/motion/Reveal";
import type { Material } from "@/content/types";

const TEXTURE: Record<Material, { src: string; note: string }> = {
  Cedar: { src: "/media/materials/cedar.jpg", note: "Vertical cedar cladding" },
  "Linea Oblique": { src: "/media/materials/linea-oblique.jpg", note: "Vertical weatherboard" },
  Brick: { src: "/media/materials/brick.jpg", note: "Clay brick veneer" },
  Concrete: { src: "/media/materials/concrete.jpg", note: "Board-formed concrete" },
  Timber: { src: "/media/materials/timber.jpg", note: "Natural timber" },
};

/** Texture swatches for the materials a home is built from (1200px renders, see scripts/brand/materials.py). */
export function MaterialPalette({ materials }: { materials: Material[] }) {
  return (
    <Reveal className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5" stagger={0.08}>
      {materials.map((m, i) => (
        <figure key={m} data-reveal className="group">
          <div
            className="aspect-square bg-cover bg-center transition-transform duration-1000 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
            style={{ backgroundImage: `url(${TEXTURE[m]?.src ?? TEXTURE.Concrete.src})` }}
            role="img"
            aria-label={`${m} texture`}
          />
          <figcaption className="mt-3 flex items-baseline justify-between gap-2 border-t border-line pt-3">
            <span className="display text-2xl text-paper">{m}</span>
            <span className="label text-stone">{String(i + 1).padStart(2, "0")}</span>
          </figcaption>
          <p className="mt-1 text-sm text-stone">{TEXTURE[m]?.note}</p>
        </figure>
      ))}
    </Reveal>
  );
}
