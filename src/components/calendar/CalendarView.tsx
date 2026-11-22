"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, CalendarPlus, ChevronLeft, ChevronRight, X } from "lucide-react";
import type { CalendarItem, CalendarKind } from "@/lib/events";
import { googleCalendarUrl } from "@/lib/calendar-links";

type Filter = "all" | "for" | "deadline" | "event";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "for", label: "FoR" },
  { id: "deadline", label: "Deadlines" },
  { id: "event", label: "Conferences & events" },
];

const kindMeta: Record<CalendarKind, { label: string; dot: string; chip: string }> = {
  session: { label: "FoR session", dot: "bg-brand", chip: "bg-brand-soft text-brand-ink" },
  for: { label: "FoR", dot: "bg-brand", chip: "bg-brand-soft text-brand-ink" },
  deadline: { label: "Deadline", dot: "bg-warn", chip: "bg-warn-soft text-warn" },
  event: { label: "Event", dot: "bg-ok", chip: "bg-ok-soft text-ok" },
};

const matches = (f: Filter, k: CalendarKind) => f === "all" || (f === "for" ? k === "for" || k === "session" : k === f);

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const iso = (y: number, m: number, d: number) =>
  `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

const longDate = (d: string) =>
  new Date(`${d}T00:00:00`).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });

const rangeLabel = (it: CalendarItem) => {
  if (!it.endDate) return longDate(it.date);
  const a = new Date(`${it.date}T00:00:00`);
  const b = new Date(`${it.endDate}T00:00:00`);
  return `${a.toLocaleDateString("en-IN", { day: "numeric", month: "short" })} to ${b.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}`;
};

const onDay = (it: CalendarItem, day: string) => it.date === day || (!!it.endDate && it.date <= day && day <= it.endDate);

export function CalendarView({ items, today, origin }: { items: CalendarItem[]; today: string; origin: string }) {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("all");
  const [cursor, setCursor] = useState(() => ({ y: +today.slice(0, 4), m: +today.slice(5, 7) - 1 }));
  const [selected, setSelected] = useState<string | null>(null);

  const visible = useMemo(() => items.filter((it) => matches(filter, it.kind)), [items, filter]);

  // Month grid, Monday first, padded to whole weeks.
  const cells = useMemo(() => {
    const first = new Date(cursor.y, cursor.m, 1);
    const lead = (first.getDay() + 6) % 7;
    const days = new Date(cursor.y, cursor.m + 1, 0).getDate();
    const out: (string | null)[] = [...Array(lead).fill(null)];
    for (let d = 1; d <= days; d++) out.push(iso(cursor.y, cursor.m, d));
    while (out.length % 7) out.push(null);
    return out;
  }, [cursor]);

  const monthLabel = new Date(cursor.y, cursor.m, 1).toLocaleDateString("en-IN", { month: "long", year: "numeric" });
  const shift = (n: number) => {
    setSelected(null);
    setCursor(({ y, m }) => {
      const d = new Date(y, m + n, 1);
      return { y: d.getFullYear(), m: d.getMonth() };
    });
  };

  const list = selected
    ? visible.filter((it) => onDay(it, selected))
    : visible.filter((it) => (it.endDate ?? it.date) >= today);
  const past = selected ? [] : visible.filter((it) => (it.endDate ?? it.date) < today).reverse();

  return (
    <div>
      {/* Filters */}
      <div role="group" aria-label="Filter" className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
              filter === f.id ? "border-fg bg-fg text-bg" : "border-line bg-card text-fg hover:border-brand"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-start">
        {/* Month grid */}
        <div className="rounded-[1.75rem] border border-line bg-card p-4 sm:p-6">
          <div className="flex items-center justify-between gap-3 px-1">
            <h2 className="font-display text-xl font-extrabold text-fg sm:text-2xl" aria-live="polite">
              {monthLabel}
            </h2>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setSelected(null);
                  setCursor({ y: +today.slice(0, 4), m: +today.slice(5, 7) - 1 });
                }}
                className="rounded-full border border-line px-3.5 py-2 text-sm font-semibold text-fg hover:border-brand"
              >
                Today
              </button>
              <button type="button" aria-label="Previous month" onClick={() => shift(-1)} className="grid size-10 place-items-center rounded-full border border-line text-fg hover:border-brand">
                <ChevronLeft className="size-4" />
              </button>
              <button type="button" aria-label="Next month" onClick={() => shift(1)} className="grid size-10 place-items-center rounded-full border border-line text-fg hover:border-brand">
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-7 gap-1 text-center text-xs font-bold text-muted">
            {weekdays.map((w) => (
              <div key={w} className="py-2">
                <span className="sm:hidden">{w[0]}</span>
                <span className="hidden sm:inline">{w}</span>
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${cursor.y}-${cursor.m}`}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-7 gap-1"
            >
              {cells.map((day, i) => {
                if (!day) return <div key={`pad-${i}`} aria-hidden className="h-12 sm:h-[4.5rem]" />;
                const dayItems = visible.filter((it) => onDay(it, day));
                const isToday = day === today;
                const isSel = day === selected;
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setSelected(isSel ? null : day)}
                    aria-pressed={isSel}
                    aria-label={`${longDate(day)}${dayItems.length ? `, ${dayItems.length} item${dayItems.length > 1 ? "s" : ""}` : ""}`}
                    className={`group relative flex h-12 flex-col items-start overflow-hidden rounded-xl p-1.5 text-left transition-colors sm:h-[4.5rem] sm:p-2 ${
                      isSel ? "bg-fg text-bg" : dayItems.length ? "bg-surface hover:bg-brand-soft" : "hover:bg-surface"
                    } ${day < today && !isSel ? "opacity-55" : ""}`}
                  >
                    <span
                      className={`grid size-6 place-items-center rounded-full text-xs font-bold sm:size-7 sm:text-sm ${
                        isToday ? "bg-brand text-white" : ""
                      }`}
                    >
                      {+day.slice(8)}
                    </span>
                    {dayItems.length > 0 && (
                      <span className="mt-auto flex w-full flex-wrap gap-1">
                        {dayItems.slice(0, 3).map((it) => (
                          <span key={it.id} className={`size-1.5 rounded-full sm:size-2 ${kindMeta[it.kind].dot}`} />
                        ))}
                      </span>
                    )}
                  </button>
                );
              })}
            </motion.div>
          </AnimatePresence>

          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-line px-1 pt-4 text-xs font-semibold text-muted">
            {(["for", "deadline", "event"] as const).map((k) => (
              <li key={k} className="flex items-center gap-2">
                <span className={`size-2 rounded-full ${kindMeta[k].dot}`} />
                {k === "for" ? "FoR sessions & dates" : k === "deadline" ? "Application deadlines" : "Conferences & events"}
              </li>
            ))}
          </ul>
        </div>

        {/* Agenda */}
        <div>
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-xl font-extrabold text-fg">
              {selected ? longDate(selected) : "Coming up"}
            </h2>
            {selected && (
              <button type="button" onClick={() => setSelected(null)} className="inline-flex items-center gap-1 text-sm font-semibold text-muted hover:text-fg">
                <X className="size-4" /> Clear
              </button>
            )}
          </div>

          {list.length === 0 ? (
            <p className="mt-4 rounded-[1.25rem] border border-dashed border-line p-6 text-sm text-muted">
              {selected ? "Nothing on this day. Pick a date with a dot, or clear the selection." : "Nothing coming up in this filter yet."}
            </p>
          ) : (
            <ol className="mt-4 space-y-3">
              {list.map((it) => (
                <Entry key={it.id} item={it} origin={origin} />
              ))}
            </ol>
          )}

          {past.length > 0 && (
            <details className="group mt-8">
              <summary className="cursor-pointer list-none text-sm font-bold text-muted hover:text-fg [&::-webkit-details-marker]:hidden">
                <span className="group-open:hidden">Show past dates ({past.length})</span>
                <span className="hidden group-open:inline">Hide past dates</span>
              </summary>
              <ol className="mt-4 space-y-3 opacity-75">
                {past.map((it) => (
                  <Entry key={it.id} item={it} origin={origin} past />
                ))}
              </ol>
            </details>
          )}
        </div>
      </div>
    </div>
  );
}

function Entry({ item, origin, past = false }: { item: CalendarItem; origin: string; past?: boolean }) {
  const meta = kindMeta[item.kind];
  const external = item.url.startsWith("http");
  return (
    <li className="rounded-[1.25rem] border border-line bg-card p-5">
      <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
        <span className={`rounded-full px-2.5 py-1 ${meta.chip}`}>{meta.label}</span>
        <span className="text-muted">
          {rangeLabel(item)}
          {item.time ? `, ${item.time}` : ""}
        </span>
      </div>
      <h3 className="mt-3 font-display text-lg font-bold leading-snug text-fg">{item.title}</h3>
      <p className="mt-1 text-sm font-semibold text-muted">{item.org}</p>
      <p className="mt-2 text-sm text-fg/80">{item.note}</p>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold">
        {item.url && (
          <a
            href={item.url}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="inline-flex items-center gap-1 text-brand-ink hover:underline"
          >
            {external ? "Official page" : "Details"} <ArrowUpRight className="size-4" />
          </a>
        )}
        {!past && (
          <a
            href={googleCalendarUrl(item, origin)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-fg hover:text-brand-ink"
          >
            <CalendarPlus className="size-4" /> Add to Google Calendar
          </a>
        )}
      </div>
    </li>
  );
}
