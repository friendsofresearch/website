import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import calendar from "@/data/calendar.json";
import { getToday } from "@/lib/events";
import { checkedLabel, items, searchIndex, sections, trustOf } from "@/lib/opportunities";
import { HubSearch } from "@/components/opportunities/HubSearch";
import { SectionTabs } from "@/components/opportunities/SectionTabs";

export const metadata: Metadata = {
  title: "Opportunities",
  description:
    "472 conferences, research programmes, scholarships, internships and competitions for MBBS students, each marked with whether its official page was read.",
};

const shortDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short" });

// Colours for the verification bar: brand for read, lighter for weaker evidence.
const trustParts = [
  { key: "official", label: "Official page read", className: "bg-brand" },
  { key: "secondary", label: "Secondary source only", className: "bg-brand/40" },
  { key: "unverified", label: "Not yet verified", className: "bg-ink/20" },
  { key: "unreach", label: "Site unreachable", className: "bg-[#c4694f]" },
] as const;

export default async function OpportunitiesPage() {
  const today = await getToday();
  const upcoming = calendar.filter((c) => c.kind !== "for" && c.date >= today).slice(0, 6);
  const official = items.filter((i) => i.verified === "official").length;
  const open = items.filter((i) => i.status === "Open now").length;
  const titles = Object.fromEntries(sections.map((s) => [s.slug, s.title]));

  return (
    <div className="bg-paper pb-20 md:pb-28">
      <header className="container-x pt-32 md:pt-40">
        <div className="grid gap-y-6 md:grid-cols-[3fr_5fr]">
          <h1 className="title-l rise">Opportunities</h1>
          <div className="rise md:pl-[clamp(1rem,2.4vw,2.5rem)] md:pt-3" style={{ "--d": "0.08s" } as React.CSSProperties}>
            <p className="lede max-w-[48ch] text-muted">
              Conferences, research programmes, scholarships, internships and competitions an MBBS student in India can
              apply to. Every entry says whether we read its official page.
            </p>
            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
              {[
                { v: items.length, l: "opportunities" },
                { v: official, l: "official pages read" },
                { v: open, l: `open on ${checkedLabel.replace(/ \d{4}$/, "")}` },
              ].map((f) => (
                <div key={f.l} className="flex flex-col-reverse">
                  <dt className="text-muted">{f.l}</dt>
                  <dd className="text-[clamp(2.2rem,4vw,3.25rem)] font-medium leading-none tracking-[-0.03em]">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="mt-12">
          <SectionTabs sections={sections} />
        </div>
      </header>

      <section aria-label="Search" className="container-x mt-10">
        <HubSearch index={searchIndex} titles={titles} />
      </section>

      {/* Sections as an index, each with how well its rows are verified. */}
      <section aria-labelledby="sections-title" className="container-x mt-16 md:mt-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="sections-title" className="title-m">
            Seven sections
          </h2>
          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted" aria-label="Bar legend">
            {trustParts.map((p) => (
              <li key={p.key} className="flex items-center gap-1.5">
                <span aria-hidden className={`size-2.5 rounded-sm ${p.className}`} />
                {p.label}
              </li>
            ))}
          </ul>
        </div>
        <ol className="mt-6 border-t border-ink/15">
          {sections.map((s) => {
            const t = trustOf(s.slug);
            return (
              <li key={s.slug} className="border-b border-ink/10">
                <Link
                  href={`/opportunities/${s.slug}`}
                  className="group grid gap-x-8 gap-y-3 py-7 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)_10rem_auto] md:items-center"
                >
                  <span className="text-2xl font-medium tracking-tight group-hover:text-brand sm:text-3xl">{s.title}</span>
                  <span className="text-muted">{s.intro}</span>
                  <span>
                    <span className="block text-sm text-muted">{s.count} listings</span>
                    <span
                      className="mt-2 flex h-2 overflow-hidden rounded-full bg-ink/10"
                      role="img"
                      aria-label={`${t.official} of ${t.total} with the official page read`}
                    >
                      {trustParts.map((p) => (
                        <span key={p.key} className={p.className} style={{ width: `${(t[p.key] / t.total) * 100}%` }} />
                      ))}
                    </span>
                  </span>
                  <ArrowRight aria-hidden className="hidden size-5 text-muted transition group-hover:translate-x-1 group-hover:text-brand md:block" />
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-labelledby="dates-title" className="container-x mt-16 grid gap-10 border-t hairline pt-10 md:mt-20 md:grid-cols-[3fr_5fr]">
        <div>
          <h2 id="dates-title" className="title-m">
            Coming up
          </h2>
          <Link href="/calendar" className="link mt-4 inline-flex items-center gap-1.5 text-lg">
            Full calendar <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
        {upcoming.length === 0 ? (
          <p className="text-lg text-muted md:pl-[clamp(1rem,2.4vw,2.5rem)]">No dated deadlines in the next few weeks. Check the calendar.</p>
        ) : (
          <ul className="divide-y divide-ink/10 border-y border-ink/10 md:ml-[clamp(1rem,2.4vw,2.5rem)]">
            {upcoming.map((c) => (
              <li key={c.title + c.date} className="grid grid-cols-[4.5rem_1fr] gap-4 py-4">
                <span className="text-brand">{shortDate(c.date)}</span>
                <span>
                  {c.url ? (
                    <a href={c.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-lg tracking-tight hover:text-brand">
                      {c.title} <ArrowUpRight aria-hidden className="size-4" />
                    </a>
                  ) : (
                    <span className="text-lg tracking-tight">{c.title}</span>
                  )}
                  <span className="block text-sm text-muted">
                    {c.org}
                    {c.note && ` · ${c.note}`}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <p className="container-x mt-12 max-w-[72ch] text-sm text-muted">
        Statuses and dates were checked on {checkedLabel}. Always confirm on the official page before you apply.{" "}
        <Link href="/opportunities/method" className="underline underline-offset-2 hover:text-ink">
          How this was checked
        </Link>
      </p>
    </div>
  );
}
