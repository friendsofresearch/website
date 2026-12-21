import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { checkedLabel, getSection, itemsIn, sections } from "@/lib/opportunities";
import { SectionList } from "@/components/opportunities/SectionList";
import { SectionTabs } from "@/components/opportunities/SectionTabs";

// All seven sections are known at build time, so every page is static.
export const instant = false;

export function generateStaticParams() {
  return sections.map((s) => ({ section: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/opportunities/[section]">): Promise<Metadata> {
  const { section } = await params;
  const s = getSection(section);
  return s ? { title: `${s.title} · Opportunities`, description: s.intro } : {};
}

export default async function SectionPage({ params }: PageProps<"/opportunities/[section]">) {
  const { section } = await params;
  const s = getSection(section);
  if (!s) notFound();
  const list = itemsIn(s.slug);
  const official = list.filter((i) => i.verified === "official").length;

  return (
    <div className="bg-paper pb-20 md:pb-28">
      <header className="container-x pt-32 md:pt-40">
        <Link href="/opportunities" className="link inline-flex items-center gap-1.5 text-muted">
          <ArrowLeft aria-hidden className="size-4" /> Opportunities
        </Link>
        <div className="mt-6 grid gap-y-6 md:grid-cols-[3fr_5fr]">
          <h1 className="title-l rise">{s.title}</h1>
          <div className="rise md:pl-[clamp(1rem,2.4vw,2.5rem)] md:pt-3" style={{ "--d": "0.08s" } as React.CSSProperties}>
            <p className="lede max-w-[48ch] text-muted">{s.intro}</p>
            <p className="mt-4 text-muted">
              {list.length} listings, {official} with the official page read. Checked {checkedLabel}.
            </p>
          </div>
        </div>
        <div className="mt-10">
          <SectionTabs sections={sections} current={s.slug} />
        </div>
      </header>

      <section aria-label={`${s.title} listings`} className="container-x mt-8">
        <SectionList items={list} />
        <p className="mt-6 text-sm text-muted">
          Statuses are as of {checkedLabel}. Always confirm dates and eligibility on the official page.
        </p>
      </section>
    </div>
  );
}
