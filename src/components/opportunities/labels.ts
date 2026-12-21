// Plain-language labels shared by the opportunities pages (server and client).

export const verifiedLabel: Record<string, string> = {
  official: "Official page read",
  secondary: "Secondary source only",
  unverified: "Not yet verified",
  unreach: "Official site unreachable",
};

export const scopeLabel: Record<string, string> = {
  india: "India",
  intl: "International or online",
};

export const fitLabel = (fit: string) => `Fit for MBBS: ${fit}`;

export const statusOrder = ["Open now", "Upcoming", "Rolling", "Closed, reopens yearly", "Unknown"];

// Turn bare URLs in evidence notes into links.
export function linkParts(text: string): { text: string; href?: string }[] {
  const parts: { text: string; href?: string }[] = [];
  const re = /https?:\/\/[^\s;,)]+/g;
  let last = 0;
  for (const m of text.matchAll(re)) {
    const i = m.index ?? 0;
    if (i > last) parts.push({ text: text.slice(last, i) });
    const url = m[0].replace(/[.:]+$/, "");
    parts.push({ text: url.replace(/^https?:\/\/(www\.)?/, "").slice(0, 48) + (url.length > 56 ? "…" : ""), href: url });
    last = i + url.length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}
