import data from "@/data/opportunities.json";

// The MBBS Opportunities database (scripts/build-opportunities.py). Statuses and facts are as
// checked on data.checkedOn; every page says so.

export type Opportunity = (typeof data.items)[number];
export type Section = (typeof data.sections)[number];

export const checkedOn = data.checkedOn;
export const sections = data.sections;
export const method = data.method;
export const items = data.items;

export const getSection = (slug: string) => sections.find((s) => s.slug === slug);
export const itemsIn = (slug: string) => items.filter((i) => i.section === slug);

// Verification mix per section, for the small trust bar on the hub.
export function trustOf(slug: string) {
  const list = itemsIn(slug);
  const n = (v: string) => list.filter((i) => i.verified === v).length;
  return { official: n("official"), secondary: n("secondary"), unverified: n("unverified"), unreach: n("unreach"), total: list.length };
}

// A slim index for the site-wide search on the hub (keeps the page light).
export const searchIndex = items.map((i) => ({
  id: i.id,
  section: i.section,
  name: i.name,
  org: i.org,
  status: i.status,
  q: `${i.name} ${i.org} ${i.place} ${i.type}`.toLowerCase(),
}));

export const checkedLabel = new Date(`${checkedOn}T00:00:00`).toLocaleDateString("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric",
});
