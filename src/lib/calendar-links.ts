import type { CalendarItem } from "@/lib/events";

// Pure helpers shared by the calendar page (client) and the .ics feed (server).

const compact = (iso: string) => iso.replaceAll("-", "");

function addDays(iso: string, days: number) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

// IST is UTC+5:30 with no daylight saving, so the conversion is fixed.
function istToUtcStamp(date: string, hhmm: string, plusMin = 0) {
  const [h, m] = hhmm.split(":").map(Number);
  const ms = Date.UTC(+date.slice(0, 4), +date.slice(5, 7) - 1, +date.slice(8, 10), h, m) - 330 * 60_000 + plusMin * 60_000;
  return new Date(ms).toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
}

// [start, end] in calendar format. All-day ranges use an exclusive end date.
export function itemRange(item: CalendarItem): [string, string] {
  if (item.start) {
    return [istToUtcStamp(item.date, item.start), istToUtcStamp(item.date, item.start, item.durationMin ?? 60)];
  }
  return [compact(item.date), compact(addDays(item.endDate ?? item.date, 1))];
}

export function absoluteUrl(url: string, origin: string) {
  if (!url) return "";
  return url.startsWith("http") ? url : `${origin}${url}`;
}

export function googleCalendarUrl(item: CalendarItem, origin: string) {
  const [start, end] = itemRange(item);
  const link = absoluteUrl(item.url, origin);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: item.title,
    dates: `${start}/${end}`,
    details: [item.org, item.note, link].filter(Boolean).join("\n\n"),
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");

// Fold lines at 75 octets-ish, per RFC 5545.
const fold = (line: string) => line.match(/.{1,73}/g)!.join("\r\n ");

export function toIcs(items: CalendarItem[], origin: string) {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Friends of Research//Calendar//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:Friends of Research",
    "X-WR-TIMEZONE:Asia/Kolkata",
  ];
  for (const item of items) {
    const [start, end] = itemRange(item);
    const timed = Boolean(item.start);
    const link = absoluteUrl(item.url, origin);
    lines.push(
      "BEGIN:VEVENT",
      `UID:${item.id}@friendsofresearch.com`,
      // Stable stamp derived from the item, so the feed is deterministic.
      `DTSTAMP:${compact(item.date)}T000000Z`,
      timed ? `DTSTART:${start}` : `DTSTART;VALUE=DATE:${start}`,
      timed ? `DTEND:${end}` : `DTEND;VALUE=DATE:${end}`,
      `SUMMARY:${esc(item.title)}`,
      `DESCRIPTION:${esc([item.org, item.note, link].filter(Boolean).join("\n\n"))}`,
      ...(link ? [`URL:${link}`] : []),
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}
