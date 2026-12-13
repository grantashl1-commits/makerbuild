// The spec sheet template: what Maker Build is asked for on each home
// (see docs/SPEC-SHEET.md). Group and line names only; products always come
// from Maker Build, never from here.

import type { Project, ProjectSpec, SpecGroup } from "./types";

export const SPEC_TEMPLATE: SpecGroup[] = [
  {
    title: "Exterior",
    items: [{ item: "Roofing" }, { item: "Cladding" }, { item: "Window joinery" }, { item: "Front door" }, { item: "Garage door" }, { item: "Decking" }],
  },
  {
    title: "Kitchen",
    items: [{ item: "Cabinetry" }, { item: "Benchtops" }, { item: "Splashback" }, { item: "Sink + tapware" }, { item: "Appliances" }, { item: "Handles" }],
  },
  {
    title: "Bathrooms",
    items: [{ item: "Vanities" }, { item: "Tiles" }, { item: "Tapware + showers" }, { item: "Toilets" }, { item: "Heated towel rails" }],
  },
  {
    title: "Interiors",
    items: [{ item: "Flooring" }, { item: "Carpet" }, { item: "Paint colours" }, { item: "Interior doors + hardware" }, { item: "Lighting" }, { item: "Window furnishings" }],
  },
  {
    title: "Comfort",
    items: [{ item: "Heating" }, { item: "Ventilation" }, { item: "Insulation" }, { item: "Hot water" }],
  },
  {
    title: "The team",
    items: [{ item: "Architect / designer" }, { item: "Kitchen design" }, { item: "Interior design" }, { item: "Landscaping" }, { item: "Photography" }],
  },
];

/** Facts already on the project that answer a template line. Real data only. */
const FROM_FACTS: Record<string, [group: string, item: string]> = {
  Exterior: ["Exterior", "Cladding"],
  Kitchen: ["Kitchen", "Cabinetry"],
  Designer: ["The team", "Architect / designer"],
  Architect: ["The team", "Architect / designer"],
  Photography: ["The team", "Photography"],
};

/**
 * A layout preview for a home with no spec sheet yet: the template, with any
 * line already answered by the project's own facts filled in. Shown on
 * preview builds only, so the gaps never reach the live site.
 */
export function draftSpec(project: Project): ProjectSpec {
  const groups = SPEC_TEMPLATE.map((g) => ({ ...g, items: g.items.map((i) => ({ ...i })) }));
  for (const f of project.facts) {
    const target = FROM_FACTS[f.label];
    const line = target && groups.find((g) => g.title === target[0])?.items.find((i) => i.item === target[1]);
    if (line) line.product = f.value;
  }
  return {
    areas: [{ label: "Floor area", m2: project.sizeM2 }, { label: "Garage" }, { label: "Decks + terraces" }, { label: "Section" }],
    groups,
  };
}
