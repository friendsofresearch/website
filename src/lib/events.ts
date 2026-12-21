import { cacheLife } from "next/cache";
import events from "@/data/events.json";
import external from "@/data/calendar.json";

export type FoREvent = (typeof events)[number] & { isPast: boolean };

export type CalendarKind = "session" | "for" | "deadline" | "event";

export type CalendarItem = {
  id: string;
  date: string; // YYYY-MM-DD
  endDate?: string;
  title: string;
  org: string;
  kind: CalendarKind;
  note: string;
  url: string;
  time?: string; // display, e.g. "5:45 PM IST"
  start?: string; // HH:mm IST, for calendar exports
  durationMin?: number;
};

// Today's date in India (YYYY-MM-DD), not UTC, so items flip to "past" at IST midnight.
// Cached so "today" is re-evaluated hourly instead of frozen at build time.
export async function getToday(): Promise<string> {
  "use cache";
  cacheLife("hours");
  return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
}

// Sessions: upcoming (soonest first, then any still without dates), then past (latest first).
// An empty date means "dates to be announced": it is upcoming and stays off the calendar.
export async function getEvents(): Promise<FoREvent[]> {
  const today = await getToday();
  const withStatus = events.map((e) => ({ ...e, isPast: e.date !== "" && e.date < today }));
  const upcoming = withStatus
    .filter((e) => !e.isPast)
    .sort((a, b) => (a.date || "9999").localeCompare(b.date || "9999"));
  const past = withStatus.filter((e) => e.isPast).sort((a, b) => b.date.localeCompare(a.date));
  return [...upcoming, ...past];
}

// FoR sessions plus curated outside deadlines and conferences, in date order.
export function getCalendarItems(): CalendarItem[] {
  const sessions: CalendarItem[] = events.filter((e) => e.date).map((e) => ({
    id: e.slug,
    date: e.date,
    title: e.title,
    org: "Friends of Research",
    kind: "session",
    note: `${e.platform}. ${e.description}`,
    url: `/webinars#${e.slug}`,
    time: e.time,
    start: e.start,
    durationMin: e.durationMin,
  }));
  const others: CalendarItem[] = external.map((x, i) => ({
    id: `${x.date}-${i}`,
    ...x,
    kind: x.kind as CalendarKind,
  }));
  return [...sessions, ...others].sort((a, b) => a.date.localeCompare(b.date));
}
