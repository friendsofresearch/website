"use client";

import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Plus, Search, X } from "lucide-react";
import { fitLabel, linkParts, scopeLabel, statusOrder, verifiedLabel } from "./labels";

export type Item = {
  id: string;
  name: string;
  org: string;
  place: string;
  status: string;
  fit: string;
  verified: string;
  scope: string;
  type: string;
  when: string;
  apply: string;
  cost: string;
  who: string;
  action: string;
  evidence: string[];
  url: string;
};

const select =
  "h-11 w-full appearance-none rounded-full bg-card px-4 pr-9 text-[0.95rem] text-ink ring-1 ring-ink/15 focus-visible:outline-2 focus-visible:outline-brand bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23586374%22 stroke-width=%222%22%3E%3Cpath d=%22m6 9 6 6 6-6%22/%3E%3C/svg%3E')] bg-[length:12px] bg-[right_1rem_center] bg-no-repeat";

const statusTone: Record<string, string> = {
  "Open now": "bg-[#10805a]",
  Upcoming: "bg-brand",
  Rolling: "bg-[#5b6bc0]",
  "Closed, reopens yearly": "bg-ink/30",
  Unknown: "bg-ink/15",
};

function Facts({ it }: { it: Item }) {
  const rows = [
    ["When", it.when],
    ["How to apply", it.apply],
    ["Cost or funding", it.cost],
    ["Who can join", it.who],
  ].filter(([, v]) => v);
  return (
    <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt className="text-sm text-muted">{k}</dt>
          <dd className="mt-1 text-ink/85">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Row({ it }: { it: Item }) {
  return (
    <li id={it.id} className="scroll-mt-28 border-b border-ink/10">
      <details className="group py-5 [&_summary::-webkit-details-marker]:hidden">
        <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] gap-x-6 gap-y-2 md:grid-cols-[minmax(0,1fr)_13rem_auto]">
          <div className="col-start-1 row-start-1 min-w-0">
            <h3 className="text-lg leading-snug tracking-tight transition-colors group-hover:text-brand sm:text-xl">{it.name}</h3>
            <p className="mt-1 text-sm text-muted">
              {it.org}
              {it.place && ` · ${it.place}`}
            </p>
          </div>
          <div className="col-span-2 col-start-1 row-start-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm md:col-span-1 md:col-start-2 md:row-start-1 md:block md:space-y-1">
            <p className="flex items-center gap-2">
              <span aria-hidden className={`size-2 shrink-0 rounded-full ${statusTone[it.status] ?? "bg-ink/15"}`} />
              {it.status}
            </p>
            <p className="text-muted">{fitLabel(it.fit)}</p>
          </div>
          <span
            aria-hidden
            className="col-start-2 row-start-1 grid size-9 place-items-center rounded-full ring-1 ring-ink/15 transition duration-300 group-open:rotate-45 group-open:bg-ink group-open:text-paper md:col-start-3"
          >
            <Plus className="size-4" />
          </span>
        </summary>

        <div className="mt-6 grid gap-8 pb-3 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div>
            <Facts it={it} />
            {it.evidence.length > 0 && (
              <div className="mt-6 border-t border-ink/10 pt-4 text-sm text-muted">
                <p className="text-ink/70">Evidence and notes</p>
                {it.evidence.map((p, i) => (
                  <p key={i} className="mt-2 [overflow-wrap:anywhere]">
                    {linkParts(p).map((part, j) =>
                      part.href ? (
                        <a key={j} href={part.href} target="_blank" rel="noopener noreferrer" className="text-brand underline underline-offset-2">
                          {part.text}
                        </a>
                      ) : (
                        <span key={j}>{part.text}</span>
                      ),
                    )}
                  </p>
                ))}
              </div>
            )}
          </div>
          <aside className="self-start rounded-2xl bg-card p-5 ring-1 ring-ink/10">
            {it.action && (
              <>
                <p className="text-sm text-muted">What you can do</p>
                <p className="mt-1.5 text-ink">{it.action}</p>
              </>
            )}
            <dl className="mt-5 space-y-1 text-sm">
              <div className="flex gap-2">
                <dt className="text-muted">Type</dt>
                <dd>{it.type || "Not stated"}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-muted">Where</dt>
                <dd>{scopeLabel[it.scope] ?? "Not stated"}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-muted">Source</dt>
                <dd>{verifiedLabel[it.verified] ?? it.verified}</dd>
              </div>
            </dl>
            {it.url && (
              <a href={it.url} target="_blank" rel="noopener noreferrer" className="ts-button mt-5 !text-[0.95rem]">
                Official page <ArrowUpRight aria-hidden className="size-4" />
              </a>
            )}
          </aside>
        </div>
      </details>
    </li>
  );
}

export function SectionList({ items }: { items: Item[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [type, setType] = useState("");
  const [scope, setScope] = useState("");
  const [officialOnly, setOfficialOnly] = useState(false);
  const [includeNo, setIncludeNo] = useState(false);
  const q = useDeferredValue(query.trim().toLowerCase());

  const types = useMemo(() => [...new Set(items.map((i) => i.type).filter(Boolean))].sort(), [items]);
  const statuses = useMemo(() => statusOrder.filter((s) => items.some((i) => i.status === s)), [items]);

  // Open the listing a link points at (e.g. from the hub search).
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    const el = id && document.getElementById(id);
    if (el) {
      el.querySelector("details")?.setAttribute("open", "");
      el.scrollIntoView({ block: "start" });
    }
  }, []);

  const results = useMemo(
    () =>
      items.filter(
        (i) =>
          (includeNo || i.fit !== "No") &&
          (!status || i.status === status) &&
          (!type || i.type === type) &&
          (!scope || i.scope === scope) &&
          (!officialOnly || i.verified === "official") &&
          (!q || `${i.name} ${i.org} ${i.place} ${i.who} ${i.type}`.toLowerCase().includes(q)),
      ),
    [items, q, status, type, scope, officialOnly, includeNo],
  );

  const filtered = query || status || type || scope || officialOnly || includeNo;
  const reset = () => {
    setQuery("");
    setStatus("");
    setType("");
    setScope("");
    setOfficialOnly(false);
    setIncludeNo(false);
  };

  const toggle = (on: boolean) =>
    `inline-flex h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-[0.95rem] ring-1 transition-colors ${
      on ? "bg-ink text-paper ring-ink" : "bg-card text-ink ring-ink/15 hover:ring-ink/40"
    }`;

  return (
    <div>
      <div className="grid gap-3 border-y border-ink/15 py-6 sm:grid-cols-2 lg:grid-cols-4">
        <label className="relative block sm:col-span-2 lg:col-span-4">
          <span className="sr-only">Search this section</span>
          <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Name, organiser or city"
            className="h-12 w-full rounded-full bg-card pl-11 pr-4 text-base text-ink ring-1 ring-ink/15 placeholder:text-muted focus-visible:outline-2 focus-visible:outline-brand"
          />
        </label>
        <label className="block">
          <span className="sr-only">Status</span>
          <select value={status} onChange={(e) => setStatus(e.target.value)} className={select}>
            <option value="">Any status</option>
            {statuses.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        {types.length > 1 && (
          <label className="block">
            <span className="sr-only">Type</span>
            <select value={type} onChange={(e) => setType(e.target.value)} className={select}>
              <option value="">Any type</option>
              {types.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
        )}
        <label className="block">
          <span className="sr-only">Where</span>
          <select value={scope} onChange={(e) => setScope(e.target.value)} className={select}>
            <option value="">Anywhere</option>
            <option value="india">India</option>
            <option value="intl">International or online</option>
          </select>
        </label>
        <div className="flex flex-wrap gap-2">
          <label className={toggle(officialOnly)}>
            <input type="checkbox" className="sr-only" checked={officialOnly} onChange={(e) => setOfficialOnly(e.target.checked)} />
            Official page read
          </label>
          {items.some((i) => i.fit === "No") && (
            <label className={toggle(includeNo)}>
              <input type="checkbox" className="sr-only" checked={includeNo} onChange={(e) => setIncludeNo(e.target.checked)} />
              Include not for MBBS
            </label>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-baseline justify-between gap-4 py-5">
        <p aria-live="polite" className="text-muted">
          {results.length} of {items.length} listings
        </p>
        {filtered && (
          <button type="button" onClick={reset} className="link inline-flex items-center gap-1 text-ink">
            <X aria-hidden className="size-4" /> Clear filters
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <p className="border-t border-ink/15 py-10 text-lg text-muted">Nothing matches. Try a broader word or clear a filter.</p>
      ) : (
        <ol className="border-t border-ink/15">
          {results.map((it) => (
            <Row key={it.id} it={it} />
          ))}
        </ol>
      )}
    </div>
  );
}
