import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { credits } from "@/lib/credits";

export const metadata: Metadata = {
  title: "Image credits",
  description: "Sources and licences for the scientific images used on the Friends of Research website.",
};

// Full attribution (title, author, source, licence) for every third-party image on the site.
export default function CreditsPage() {
  return (
    <div className="container-x pb-8 pt-32 md:pt-40">
      <div className="rise">
        <h1 className="display text-[2.75rem] leading-[1.02] sm:text-6xl">Image credits.</h1>
        <p className="mt-5 max-w-[60ch] text-lg text-muted">
          The scientific images on this site come from Wikimedia Commons and are in the public domain or shared under
          Creative Commons Attribution licences. Thank you to the researchers and institutions who make their work
          open.
        </p>
      </div>

      <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {credits.map((c) => (
          <li key={c.slug} className="overflow-hidden rounded-[1.75rem] border border-line bg-card">
            <div className="relative aspect-[16/10] bg-[#06080d]">
              <Image src={c.src} alt={c.caption} fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="p-5">
              <p className="font-display font-bold text-fg">{c.caption}</p>
              <dl className="mt-3 space-y-1 text-sm">
                <div className="flex gap-2">
                  <dt className="w-16 shrink-0 text-muted">Title</dt>
                  <dd className="text-fg/85">{c.title}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-16 shrink-0 text-muted">Author</dt>
                  <dd className="text-fg/85">{c.author}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-16 shrink-0 text-muted">Licence</dt>
                  <dd>
                    {c.licenseUrl ? (
                      <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer license" className="font-semibold text-brand-ink hover:underline">
                        {c.license}
                      </a>
                    ) : (
                      <span className="font-semibold text-fg">{c.license}</span>
                    )}
                  </dd>
                </div>
              </dl>
              <a
                href={c.source}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-brand-ink hover:underline"
              >
                Source on Wikimedia Commons <ArrowUpRight className="size-4" />
              </a>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-10 max-w-[70ch] text-sm text-muted">
        Images are resized, cropped and shown under colour overlays for layout. The original files are unchanged at
        their sources.
      </p>
    </div>
  );
}
