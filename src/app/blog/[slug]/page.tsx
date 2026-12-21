import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPost, getPosts, postDate, renderMarkdown } from "@/lib/blog";

// Every post is known at build time (generateStaticParams), so the page is fully static;
// this tells Next not to require a streaming shell for the slug lookup.
export const instant = false;

export function generateStaticParams() {
  const slugs = getPosts().map((p) => ({ slug: p.slug }));
  // Cache Components needs at least one entry. With no published posts yet, a placeholder
  // that matches nothing (and so renders the 404 page).
  return slugs.length ? slugs : [{ slug: "no-posts-yet" }];
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  return post ? { title: post.title, description: post.summary } : {};
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <article className="bg-paper pb-20 md:pb-28">
      <header className="container-x pt-32 md:pt-40">
        <Link href="/blog" className="link inline-flex items-center gap-1.5 text-muted">
          <ArrowLeft aria-hidden className="size-4" /> Blog
        </Link>
        <h1 className="title-l rise mt-6 max-w-[22ch]">{post.title}</h1>
        <p className="mt-5 text-muted">
          {postDate(post.date)} · {post.author}
          {post.draft && <span className="ml-2 text-brand">Draft, not public yet</span>}
        </p>
      </header>
      <div className="container-x mt-10 md:mt-12">
        <div className="prose-for max-w-[68ch]" dangerouslySetInnerHTML={{ __html: renderMarkdown(post.body) }} />
      </div>
    </article>
  );
}
