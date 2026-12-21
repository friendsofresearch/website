import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

// Blog posts are markdown files in src/content/blog/<slug>.md with a small frontmatter block:
//   title, date (YYYY-MM-DD), author, summary, draft (true hides it on the live site).

const DIR = path.join(process.cwd(), "src/content/blog");

export type Post = {
  slug: string;
  title: string;
  date: string;
  author: string;
  summary: string;
  draft: boolean;
  body: string;
};

function parse(file: string): Post {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8").replace(/\r\n/g, "\n");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const meta: Record<string, string> = {};
  for (const line of (m?.[1] ?? "").split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, "$1");
  }
  return {
    slug: file.replace(/\.md$/, ""),
    title: meta.title ?? file,
    date: meta.date ?? "",
    author: meta.author ?? "Friends of Research",
    summary: meta.summary ?? "",
    draft: meta.draft === "true",
    body: m?.[2] ?? raw,
  };
}

// Drafts show while developing locally and never on the live site.
const showDrafts = process.env.NODE_ENV !== "production";

export function getPosts(): Post[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map(parse)
    .filter((p) => showDrafts || !p.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((p) => p.slug === slug);
}

export function renderMarkdown(md: string): string {
  return marked.parse(md, { async: false }) as string;
}

export const postDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
