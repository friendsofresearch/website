import credits from "@/data/credits.json";

export type Credit = (typeof credits)[number];

export const creditBySlug: Record<string, Credit> = Object.fromEntries(credits.map((c) => [c.slug, c]));

// Short attribution for under-image captions; full title/author/source/licence lives on /credits.
export function shortCredit(slug: string) {
  const c = creditBySlug[slug];
  const who = c.author
    .replace(/ from Germany$/, "")
    .replace(/ Image Gallery from Bethesda, Maryland, USA$/, "")
    .replace(/_Flickr$/, "");
  return `${who}, ${c.license === "Public domain" ? "public domain" : c.license}`;
}

export { credits };
