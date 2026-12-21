import type { Metadata } from "next";
import Link from "next/link";
import { getPosts, postDate } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes, guides and session write-ups from Friends of Research.",
};

export default function BlogPage() {
  const posts = getPosts();
  return (
    <div className="bg-paper pb-20 md:pb-28">
      <header className="container-x grid gap-y-6 pt-32 md:grid-cols-[3fr_5fr] md:pt-40">
        <h1 className="title-l rise">Blog</h1>
        <p className="lede rise max-w-[46ch] text-muted md:pl-[clamp(1rem,2.4vw,2.5rem)] md:pt-3" style={{ "--d": "0.08s" } as React.CSSProperties}>
          Notes, guides and write-ups from our webinars and cohorts.
        </p>
      </header>

      <div className="container-x mt-12 md:mt-16">
        {posts.length === 0 && <p className="border-t border-ink/15 pt-10 text-lg text-muted">The first posts are on their way.</p>}
        {posts.map((p) => (
          <article key={p.slug} className="grid gap-3 border-t border-ink/15 py-8 md:grid-cols-[3fr_5fr] md:py-10">
            <p className="text-muted">
              {postDate(p.date)}
              {p.draft && <span className="ml-2 text-brand">Draft, not public yet</span>}
            </p>
            <div className="md:pl-[clamp(1rem,2.4vw,2.5rem)]">
              <h2 className="text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
                <Link href={`/blog/${p.slug}`} className="hover:text-brand">
                  {p.title}
                </Link>
              </h2>
              {p.summary && <p className="mt-3 max-w-[60ch] text-lg text-muted">{p.summary}</p>}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
