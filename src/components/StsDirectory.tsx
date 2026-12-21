"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import data from "@/data/icmr-sts.json";

type Entry = {
  id: number;
  topic: string;
  department: string;
  college: string;
  state: string;
  year: number;
  source: string;
  note?: string;
};

const entries = data as Entry[];
const years = [...new Set(entries.map((e) => e.year))].sort((a, b) => b - a);
const departments = [...new Set(entries.map((e) => e.department))].sort((a, b) =>
  a === "Not stated" ? 1 : b === "Not stated" ? -1 : a.localeCompare(b),
);
const colleges = [...new Set(entries.map((e) => e.college))].sort();

const chip = (on: boolean) =>
  `rounded-full px-4 py-2 text-[0.95rem] transition-colors ${
    on ? "bg-ink text-paper" : "bg-card text-ink ring-1 ring-ink/15 hover:ring-ink/40"
  }`;

const select =
  "h-11 w-full appearance-none rounded-full bg-card px-4 pr-9 text-[0.95rem] text-ink ring-1 ring-ink/15 focus-visible:outline-2 focus-visible:outline-brand bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23586374%22 stroke-width=%222%22%3E%3Cpath d=%22m6 9 6 6 6-6%22/%3E%3C/svg%3E')] bg-[length:12px] bg-[right_1rem_center] bg-no-repeat";

export function StsDirectory() {
  const [query, setQuery] = useState("");
  const [year, setYear] = useState<number | "all">("all");
  const [dept, setDept] = useState("all");
  const [college, setCollege] = useState("all");
  const q = useDeferredValue(query.trim().toLowerCase());

  const results = useMemo(
    () =>
      entries.filter(
        (e) =>
          (year === "all" || e.year === year) &&
          (dept === "all" || e.department === dept) &&
          (college === "all" || e.college === college) &&
          (!q || `${e.topic} ${e.department} ${e.college} ${e.state}`.toLowerCase().includes(q)),
      ),
    [q, year, dept, college],
  );

  const filtered = query || year !== "all" || dept !== "all" || college !== "all";
  const reset = () => {
    setQuery("");
    setYear("all");
    setDept("all");
    setCollege("all");
  };

  return (
    <div>
      {/* Controls sit together, above the results they change. */}
      <div className="grid gap-4 border-y border-ink/15 py-6 lg:grid-cols-[1.4fr_1fr_1fr]">
        <label className="relative block lg:col-span-3">
          <span className="sr-only">Search topics</span>
          <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search topics, e.g. diabetes"
            className="h-12 w-full rounded-full bg-card pl-11 pr-4 text-base text-ink ring-1 ring-ink/15 placeholder:text-muted focus-visible:outline-2 focus-visible:outline-brand"
          />
        </label>

        <div role="group" aria-label="Selection year" className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={year === "all"} onClick={() => setYear("all")} className={chip(year === "all")}>
            All years
          </button>
          {years.map((y) => (
            <button key={y} type="button" aria-pressed={year === y} onClick={() => setYear(y)} className={chip(year === y)}>
              STS {y}
            </button>
          ))}
        </div>

        <label className="block">
          <span className="sr-only">Department</span>
          <select value={dept} onChange={(e) => setDept(e.target.value)} className={select}>
            <option value="all">All departments</option>
            {departments.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="sr-only">Medical college</span>
          <select value={college} onChange={(e) => setCollege(e.target.value)} className={select}>
            <option value="all">All colleges</option>
            {colleges.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="flex flex-wrap items-baseline justify-between gap-4 py-5">
        <p aria-live="polite" className="text-muted">
          {results.length === entries.length ? `All ${entries.length} topics` : `${results.length} of ${entries.length} topics`}
        </p>
        {filtered && (
          <button type="button" onClick={reset} className="link inline-flex items-center gap-1 text-ink">
            <X aria-hidden className="size-4" /> Clear filters
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <p className="border-t border-ink/15 py-10 text-lg text-muted">No topics match. Try a broader word or clear a filter.</p>
      ) : (
        <ol className="border-t border-ink/15">
          {results.map((e) => (
            <li
              key={e.id}
              className="grid gap-x-6 gap-y-1.5 border-b border-ink/10 py-5 md:grid-cols-[minmax(0,2.2fr)_minmax(0,1fr)_minmax(0,1.6fr)_4.5rem_5.5rem] md:items-baseline"
            >
              <p className="text-lg leading-snug tracking-tight">{e.topic}</p>
              <p className="text-ink/75">{e.department}</p>
              <p className="text-ink/75">
                {e.college}
                <span className="text-muted">, {e.state}</span>
                {e.note && <span className="block text-sm text-muted">{e.note}</span>}
              </p>
              <p className="text-muted">{e.year}</p>
              <a
                href={e.source}
                target="_blank"
                rel="noopener noreferrer"
                className="link inline-flex w-fit items-center gap-1 text-sm text-brand"
                aria-label={`Source for ${e.topic}`}
              >
                Source <ArrowUpRight aria-hidden className="size-3.5" />
              </a>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
