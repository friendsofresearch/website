"use client";

import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import { ArrowRight, Search } from "lucide-react";

type Entry = { id: string; section: string; name: string; org: string; status: string; q: string };

// Search all listings at once; each result opens its entry inside its section.
export function HubSearch({ index, titles }: { index: Entry[]; titles: Record<string, string> }) {
  const [query, setQuery] = useState("");
  const q = useDeferredValue(query.trim().toLowerCase());
  const results = useMemo(() => (q.length < 2 ? [] : index.filter((e) => e.q.includes(q))), [index, q]);

  return (
    <div>
      <label className="relative block">
        <span className="sr-only">Search all {index.length} opportunities</span>
        <Search aria-hidden className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-muted" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Search all ${index.length} opportunities, e.g. ICMR, Cochrane, Bengaluru`}
          className="h-14 w-full rounded-full bg-card pl-13 pr-5 text-lg text-ink ring-1 ring-ink/15 placeholder:text-muted focus-visible:outline-2 focus-visible:outline-brand"
        />
      </label>

      {q.length >= 2 && (
        <div className="mt-4">
          <p aria-live="polite" className="text-muted">
            {results.length === 0 ? "Nothing matches. Try another word." : `${results.length} found`}
          </p>
          {results.length > 0 && (
            <ul className="mt-3 max-h-[26rem] overflow-y-auto border-y border-ink/15">
              {results.slice(0, 60).map((r) => (
                <li key={r.id} className="border-b border-ink/10 last:border-0">
                  <Link
                    href={`/opportunities/${r.section}#${r.id}`}
                    className="group grid gap-x-6 gap-y-1 py-3.5 sm:grid-cols-[minmax(0,1fr)_12rem_auto] sm:items-center"
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-lg tracking-tight group-hover:text-brand">{r.name}</span>
                      <span className="block truncate text-sm text-muted">{r.org}</span>
                    </span>
                    <span className="text-sm text-muted">
                      {titles[r.section]} · {r.status}
                    </span>
                    <ArrowRight aria-hidden className="hidden size-4 text-muted group-hover:text-brand sm:block" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {results.length > 60 && <p className="mt-2 text-sm text-muted">Showing the first 60. Add a word to narrow it down.</p>}
        </div>
      )}
    </div>
  );
}
