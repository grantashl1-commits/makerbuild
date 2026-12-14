import type { Metadata } from "next";
import Image from "next/image";
import { MarkLine, Shape } from "@/components/brand";
import { LOCKUP_BARLOW, LOCKUP_JOST, LOCKUP_TENOR, MARK_LINE, WORD_JOST } from "@/components/brand-line";

// Preview-only brand board for the navy + bone direction. Not linked from the
// navigation and not indexed.
export const metadata: Metadata = {
  title: "Brand direction: navy + bone",
  robots: { index: false, follow: false },
};

const swatches = [
  { name: "Faded navy", hex: "#243248", use: "Surfaces: page background, panels", dark: true },
  { name: "Maker navy", hex: "#011B34", use: "Type and the mark on bone. The client's specified navy.", dark: true },
  { name: "Slate", hex: "#435370", use: "Rules and borders on navy", dark: true },
  { name: "Bone", hex: "#ECE5D8", use: "Type on navy; the plaster surface", dark: false },
  { name: "Paper", hex: "#F5F0E7", use: "Flat light sections, buttons", dark: false },
  { name: "Stone", hex: "#AEB5BE", use: "Secondary text on navy", dark: false },
  { name: "Bronze", hex: "#CFA676", use: "Accent: labels, awards, progress lines. #6C4A2B on bone.", dark: false },
  { name: "Walnut", hex: "#5A3E2B", use: "Timber feature panels", dark: true },
];

const typefaces = [
  { shape: LOCKUP_JOST, name: "Jost Light", note: "Geometric and calm. Closest to the reference, very legible small. Recommended." },
  { shape: LOCKUP_TENOR, name: "Tenor Sans", note: "Classical proportions with a little stroke contrast. The most bespoke-feeling of the three." },
  { shape: LOCKUP_BARLOW, name: "Barlow Light", note: "The site's own type family, so the logo and headings feel like one system." },
];

export default function BrandBoard() {
  return (
    <>
      {/* Intro */}
      <section className="px-gutter pb-20 pt-[calc(var(--header-h)+12vh)]">
        <p className="label mb-6 text-glow">Brand direction / preview</p>
        <h1 className="display max-w-[16ch] text-[clamp(3rem,8vw,8rem)] text-paper">
          Drawn in navy. <span className="concrete-text">Finished in bone.</span>
        </h1>
        <p className="mt-10 max-w-xl text-lg leading-relaxed text-mist">
          A quieter, more architectural Maker Build. A faded navy carries the site, raw bone plaster replaces the charred timber, and the logo is
          redrawn as line work from the original mark, so it is new without losing what people already know.
        </p>
      </section>

      {/* Primary lockup on navy */}
      <section className="border-t border-line px-gutter py-24 md:py-36">
        <div className="mx-auto max-w-3xl">
          <Shape shape={LOCKUP_JOST} className="w-full text-bone" />
        </div>
      </section>

      {/* The idea behind the mark */}
      <section className="woodgrain px-gutter py-24 md:py-32">
        <p className="label mb-12 text-glow">The mark</p>
        <div className="grid gap-16 md:grid-cols-[1.1fr_1fr] md:items-center">
          <div className="relative">
            <svg viewBox="40 60 420 300" className="w-full text-paper" role="img" aria-label="Line mark with construction lines">
              <g stroke="currentColor" strokeWidth="0.6" opacity="0.45" fill="none" strokeDasharray="3 4">
                <line x1="40" x2="460" y1="314" y2="314" />
                <line x1="193.7" x2="193.7" y1="70" y2="340" />
                <line x1="305.5" x2="305.5" y1="70" y2="340" />
                <path d="M 135 314 A 60 60 0 0 1 108 260" />
              </g>
              <text x="96" y="284" className="fill-current text-[10px] tracking-[0.2em]" opacity="0.7">
                62.6&deg;
              </text>
              <text x="44" y="306" className="fill-current text-[9px] tracking-[0.2em]" opacity="0.7">
                &plusmn;0.00
              </text>
              <path d={MARK_LINE.d} fill="currentColor" fillRule="evenodd" />
            </svg>
          </div>
          <ul className="grid gap-10 text-mist">
            <li>
              <p className="label mb-3 text-paper">Same pitch</p>
              <p className="leading-relaxed">The two gables keep the 62.6&deg; roof pitch of the original Maker Build mark. Each apex sits directly above the other&rsquo;s base.</p>
            </li>
            <li>
              <p className="label mb-3 text-paper">Interlocked, not stacked</p>
              <p className="leading-relaxed">The right roof passes under the left, the way the bands weave in the original. It reads as two pavilions, like Lacebark.</p>
            </li>
            <li>
              <p className="label mb-3 text-paper">A collar tie in the A</p>
              <p className="leading-relaxed">
                The A in the wordmark is a gable at the same pitch with its crossbar set high, like the collar tie that holds a roof together. It keeps the bar,
                so it can&rsquo;t be mistaken for another studio&rsquo;s open A.
              </p>
            </li>
          </ul>
        </div>
      </section>

      {/* Typography trials */}
      <section className="px-gutter py-24 md:py-32">
        <p className="label mb-4 text-glow">Typography trials</p>
        <h2 className="display mb-16 text-[clamp(2.2rem,5vw,4.5rem)] text-paper">Same mark, three voices</h2>
        <div className="grid gap-px bg-line md:grid-cols-3">
          {typefaces.map((t) => (
            <figure key={t.name} className="flex flex-col justify-between gap-12 bg-ink p-8 md:p-10">
              <Shape shape={t.shape} className="w-full text-bone" title={`Maker Build logo in ${t.name}`} />
              <figcaption>
                <p className="label mb-2 text-paper">{t.name}</p>
                <p className="text-sm leading-relaxed text-stone">{t.note}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* On bone + small sizes */}
      <section className="woodgrain px-gutter py-24 md:py-32">
        <p className="label mb-12 text-glow">On bone, and small</p>
        <div className="grid gap-16 md:grid-cols-[1.4fr_1fr] md:items-end">
          <Shape shape={LOCKUP_JOST} className="w-full max-w-xl text-paper" />
          <div className="grid gap-10">
            <div className="flex items-center gap-4 text-paper">
              <MarkLine className="h-8 w-auto" />
              <Shape shape={WORD_JOST} className="h-[0.62rem] w-auto" />
            </div>
            <div className="flex items-end gap-6 text-paper">
              <MarkLine bold className="h-4 w-auto" title="Mark at 16px" />
              <MarkLine bold className="h-6 w-auto" title="Mark at 24px" />
              <MarkLine className="h-10 w-auto" title="Mark at 40px" />
              <MarkLine className="h-16 w-auto" title="Mark at 64px" />
            </div>
            <p className="text-sm text-stone">Below about 24px the mark switches to a heavier cut so the lines don&rsquo;t break up.</p>
          </div>
        </div>
      </section>

      {/* Palette */}
      <section className="px-gutter py-24 md:py-32">
        <p className="label mb-12 text-glow">Palette</p>
        <div className="grid grid-cols-2 gap-px bg-line md:grid-cols-3 lg:grid-cols-6">
          {swatches.map((s) => (
            <div key={s.hex} className="bg-ink">
              <div className="aspect-[4/5] outline outline-1 -outline-offset-1 outline-paper/15" style={{ background: s.hex }} />
              <div className="p-5">
                <p className="label text-paper">{s.name}</p>
                <p className="mt-1 font-[family-name:var(--font-cond)] text-sm tracking-[0.12em] text-mist">{s.hex}</p>
                <p className="mt-3 text-sm leading-relaxed text-stone">{s.use}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-2xl text-sm leading-relaxed text-stone">
          #011B34 is the navy the client specified. As a full-page background it is very dark and close to black on most screens, so it&rsquo;s used here for
          type and the mark on bone. The surfaces use a faded version of it. Use the switcher (bottom left) to see the whole site in #011B34.
        </p>
      </section>

      {/* Materials */}
      <section className="border-t border-line px-gutter py-24 md:py-32">
        <p className="label mb-4 text-glow">Materials</p>
        <h2 className="display mb-6 text-[clamp(2.2rem,5vw,4.5rem)] text-paper">From their own home</h2>
        <p className="mb-12 max-w-xl text-mist">
          The textures come from the house Aaron and Kyly built for themselves: the navy tiled bathroom, the walnut-lined snug, brass tapware and
          lighting, and soft plaster walls. The brass is taken a shade warmer, to bronze.
        </p>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <figure>
            <div className="woodgrain aspect-[4/5]" />
            <figcaption className="mt-4">
              <p className="label text-paper">Raw bone plaster</p>
              <p className="mt-2 text-sm leading-relaxed text-stone">The light surface, where the charred timber was. A sand-float finish with navy type.</p>
            </figcaption>
          </figure>
          <figure>
            <div className="concrete aspect-[4/5]" />
            <figcaption className="mt-4">
              <p className="label text-paper">Navy finger tile</p>
              <p className="mt-2 text-sm leading-relaxed text-stone">Feature panels, after their bathroom. Kept under a solid navy veil, so it reads as colour first and tile only up close.</p>
            </figcaption>
          </figure>
          <figure>
            <div className="walnut aspect-[4/5]" />
            <figcaption className="mt-4">
              <p className="label text-paper">Walnut panelling</p>
              <p className="mt-2 text-sm leading-relaxed text-stone">After the walnut snug. A deep walnut tone with the grain barely showing. Used sparingly: the menu.</p>
            </figcaption>
          </figure>
          <figure>
            <div className="monogram aspect-[4/5]" />
            <figcaption className="mt-4">
              <p className="label text-paper">Monogram navy</p>
              <p className="mt-2 text-sm leading-relaxed text-stone">The mark repeated at about 5% in bronze, like a monogram print. One panel only: the awards.</p>
            </figcaption>
          </figure>
          <figure>
            <div className="flex aspect-[4/5] items-end bg-[image:var(--bronze-satin)] p-5">
              <p className="display text-[clamp(2.5rem,5vw,4rem)] leading-none text-[#3b2a14]">Bronze</p>
            </div>
            <figcaption className="mt-4">
              <p className="label text-paper">Bronze satin</p>
              <p className="mt-2 text-sm leading-relaxed text-stone">The accent: one word or number per heading takes the sheen; labels use solid bronze. Never large areas.</p>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Photo grade */}
      <section className="border-t border-line px-gutter py-24 md:py-32">
        <p className="label mb-4 text-glow">Photo grade</p>
        <h2 className="display mb-6 text-[clamp(2.2rem,5vw,4.5rem)] text-paper">Soft, faded, navy in the shadows</h2>
        <p className="mb-12 max-w-xl text-mist">
          Every photo and film on the site gets the same gentle grade: blacks lift to navy, whites warm to bone, colour eases back a little. It&rsquo;s applied
          in the browser, so the client&rsquo;s original photos are untouched.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <figure>
            <div className="relative aspect-[3/2] overflow-hidden">
              <Image src="/media/projects/lacebark/02.jpg" alt="Lacebark at dusk, original photo" fill sizes="50vw" className="object-cover" style={{ filter: "none" }} />
            </div>
            <figcaption className="label mt-3 text-stone">Original</figcaption>
          </figure>
          <figure>
            <div className="relative aspect-[3/2] overflow-hidden">
              <Image src="/media/projects/lacebark/02.jpg" alt="Lacebark at dusk, with the navy grade" fill sizes="50vw" className="object-cover" />
            </div>
            <figcaption className="label mt-3 text-stone">Navy + bone grade</figcaption>
          </figure>
        </div>
      </section>

      {/* Files */}
      <section className="woodgrain px-gutter py-20">
        <p className="label mb-8 text-glow">Logo files (SVG)</p>
        <ul className="flex flex-wrap gap-x-10 gap-y-4 text-lg text-paper">
          {[
            ["Lockup, Jost", "lockup-jost.svg"],
            ["Lockup, Tenor Sans", "lockup-tenor.svg"],
            ["Lockup, Barlow", "lockup-barlow.svg"],
            ["Wordmark, Jost", "wordmark-jost.svg"],
            ["Mark", "mark-line.svg"],
            ["Mark, small sizes", "mark-line-bold.svg"],
          ].map(([label, file]) => (
            <li key={file}>
              <a className="ulink" href={`/media/brand/navy/${file}`} download>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
