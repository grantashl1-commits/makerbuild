import { Icon, type IconName } from "@/components/icons";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowLink, Eyebrow } from "@/components/ui/bits";
import { Picture } from "@/components/ui/Picture";
import type { ProjectSpec } from "@/content/types";

const COUNTS: { key: "bedrooms" | "bathrooms" | "living" | "garaging"; label: string; icon: IconName }[] = [
  { key: "bedrooms", label: "Bedrooms", icon: "bed" },
  { key: "bathrooms", label: "Bathrooms", icon: "bath" },
  { key: "living", label: "Living", icon: "living" },
  { key: "garaging", label: "Garaging", icon: "garage" },
];

function Pending() {
  return <span className="text-stone/70">To confirm</span>;
}

/**
 * Show-home style spec sheet: the counts, the areas and every selection, so a
 * visitor can point at a home and say "that benchtop, those tiles".
 * `draft` marks the layout preview (template lines still to confirm).
 */
export function SpecSheet({ name, spec, draft = false }: { name: string; spec: ProjectSpec; draft?: boolean }) {
  const counts = COUNTS.filter((c) => draft || spec[c.key] != null);
  const areas = spec.areas?.filter((a) => draft || a.m2 != null) ?? [];
  const groups = spec.groups?.map((g) => ({ ...g, items: g.items.filter((i) => draft || i.product) })).filter((g) => g.items.length) ?? [];

  return (
    <section aria-labelledby="spec-title" className="border-t border-line px-gutter py-20 md:py-28">
      {draft ? (
        <p role="note" className="label mb-12 inline-block border border-dashed border-glow/60 px-4 py-2.5 leading-relaxed text-glow">
          Preview only: the spec sheet layout. Each &ldquo;to confirm&rdquo; is filled in from Maker Build&rsquo;s selections.
        </p>
      ) : null}

      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow className="mb-8">Spec sheet</Eyebrow>
          <h2 id="spec-title" className="display text-[clamp(2.2rem,4.4vw,4.4rem)] text-paper">
            What went into <span className="concrete-text">{name}</span>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-mist">
            The selections behind this home, from the cladding through to the tapware, set out so you can see exactly what went into it.
          </p>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          {counts.length ? (
            <ul className="grid grid-cols-2 border-t border-line sm:grid-cols-4">
              {counts.map((c) => (
                <li key={c.key} className="flex flex-col gap-3 border-b border-line py-6 sm:border-b-0 sm:pr-4">
                  <Icon name={c.icon} size={28} strokeWidth={1.25} className="text-glow" />
                  <span className="display text-[clamp(2.2rem,3.4vw,3rem)] leading-none text-paper">
                    {spec[c.key] ?? <span className="text-stone/50">&ndash;</span>}
                  </span>
                  <span className="label text-stone">{c.label}</span>
                </li>
              ))}
            </ul>
          ) : null}

          {areas.length ? (
            <dl className={counts.length ? "sm:border-t sm:border-line" : ""}>
              {areas.map((a) => (
                <div key={a.label} className="grid grid-cols-[1fr_auto] items-baseline gap-4 border-b border-dashed border-line py-4">
                  <dt className="label text-mist">{a.label}</dt>
                  <dd className="text-right text-lg text-paper">{a.m2 != null ? `${a.m2} m²` : <Pending />}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </div>

      {groups.length ? (
        <Reveal className="mt-20 grid gap-x-12 gap-y-14 md:grid-cols-2 lg:grid-cols-3" y={24}>
          {groups.map((g) => (
            <div key={g.title} data-reveal>
              <h3 className="label border-b border-glow/50 pb-3 text-glow">{g.title}</h3>
              <dl>
                {g.items.map((i) => (
                  <div key={i.item} className="border-b border-dashed border-line py-3.5">
                    <dt className="label text-[0.68rem] text-stone">{i.item}</dt>
                    <dd className="mt-1.5 leading-snug text-paper">
                      {i.product ?? <Pending />}
                      {i.supplier ? <span className="mt-0.5 block text-sm text-mist">{i.supplier}</span> : null}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </Reveal>
      ) : null}

      {spec.floorPlan ? (
        <figure className="mt-20">
          <div className="bg-paper p-6 md:p-12">
            <Picture media={spec.floorPlan} sizes="(min-width: 1024px) 80vw, 100vw" className="mx-auto max-w-5xl" />
          </div>
          <figcaption className="label mt-4 text-stone">Floor plan, indicative only</figcaption>
        </figure>
      ) : null}

      <div className="mt-16 flex flex-col gap-8 border-t border-line pt-10 md:flex-row md:items-center md:justify-between">
        <p className="max-w-xl text-lg leading-relaxed text-mist">Planning your own build? We can tell you more about any product or finish in this home.</p>
        <ArrowLink href="/contact">Ask about selections</ArrowLink>
      </div>
    </section>
  );
}
