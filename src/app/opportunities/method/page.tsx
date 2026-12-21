import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { method, sections } from "@/lib/opportunities";
import { SectionTabs } from "@/components/opportunities/SectionTabs";

export const metadata: Metadata = {
  title: "How this was checked · Opportunities",
  description: "How the opportunities database was built and verified, what it does not cover, and what was excluded.",
};

const cols = [
  { key: "rows", label: "Rows" },
  { key: "official", label: "Official page read" },
  { key: "secondary", label: "Secondary only" },
  { key: "unverified", label: "Unverified" },
  { key: "unreachable", label: "Site unreachable" },
] as const;

export default function MethodPage() {
  const body = method.trust.filter((r) => r.section !== "Total");
  const total = method.trust.find((r) => r.section === "Total");

  return (
    <div className="bg-paper pb-20 md:pb-28">
      <header className="container-x pt-32 md:pt-40">
        <Link href="/opportunities" className="link inline-flex items-center gap-1.5 text-muted">
          <ArrowLeft aria-hidden className="size-4" /> Opportunities
        </Link>
        <div className="mt-6 grid gap-y-6 md:grid-cols-[3fr_5fr]">
          <h1 className="title-l rise">How this was checked</h1>
          <p className="lede rise max-w-[48ch] text-muted md:pl-[clamp(1rem,2.4vw,2.5rem)] md:pt-3" style={{ "--d": "0.08s" } as React.CSSProperties}>
            {method.intro}
          </p>
        </div>
        <div className="mt-10">
          <SectionTabs sections={sections} current="method" />
        </div>
      </header>

      <section aria-labelledby="trust" className="container-x mt-14">
        <h2 id="trust" className="title-m">
          Trust by section
        </h2>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-left">
            <thead>
              <tr className="border-b border-ink/15 text-sm text-muted">
                <th className="py-3 pr-4 font-normal">Section</th>
                {cols.map((c) => (
                  <th key={c.key} className="py-3 pl-4 text-right font-normal">
                    {c.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {body.map((r) => (
                <tr key={r.section} className="border-b border-ink/10">
                  <td className="py-3 pr-4">{r.section}</td>
                  {cols.map((c) => (
                    <td key={c.key} className="py-3 pl-4 text-right tabular-nums text-ink/80">
                      {r[c.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
            {total && (
              <tfoot>
                <tr className="border-b border-ink/15">
                  <th className="py-3 pr-4 font-medium">Total</th>
                  {cols.map((c) => (
                    <td key={c.key} className="py-3 pl-4 text-right font-medium tabular-nums">
                      {total[c.key]}
                    </td>
                  ))}
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </section>

      <section aria-labelledby="gaps" className="container-x mt-16 grid gap-8 border-t hairline pt-10 md:grid-cols-[3fr_5fr]">
        <h2 id="gaps" className="title-m">
          What is not covered
        </h2>
        <ul className="space-y-3 md:pl-[clamp(1rem,2.4vw,2.5rem)]">
          {method.gaps.map((g) => (
            <li key={g} className="border-l-2 border-ink/15 pl-4 text-ink/85">
              {g}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="excluded" className="container-x mt-16 border-t hairline pt-10">
        <h2 id="excluded" className="title-m">
          Checked and excluded
        </h2>
        <p className="mt-3 max-w-[60ch] text-muted">
          {method.excluded.length} rows from the first pass failed the official-page check. They are listed so you
          don&apos;t spend time on them.
        </p>
        <details className="group mt-6 [&_summary::-webkit-details-marker]:hidden">
          <summary className="link inline-flex cursor-pointer list-none text-lg">
            <span className="group-open:hidden">Show all {method.excluded.length}</span>
            <span className="hidden group-open:inline">Hide the list</span>
          </summary>
          <ul className="mt-6 border-t border-ink/15">
            {method.excluded.map((x) => (
              <li key={x.name + x.section} className="grid gap-x-8 gap-y-1 border-b border-ink/10 py-4 md:grid-cols-[minmax(0,2fr)_10rem_minmax(0,3fr)]">
                <p className="tracking-tight">{x.name}</p>
                <p className="text-sm text-muted">{x.section}</p>
                <p className="text-sm text-ink/75">{x.reason}</p>
              </li>
            ))}
          </ul>
        </details>
      </section>
    </div>
  );
}
