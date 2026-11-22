import { getCalendarItems } from "@/lib/events";
import { toIcs } from "@/lib/calendar-links";
import site from "@/data/site.json";

// Subscribable feed of every calendar item: FoR sessions plus curated deadlines and conferences.
export function GET() {
  const body = toIcs(getCalendarItems(), `https://${site.domain}`);
  return new Response(body, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'inline; filename="friends-of-research.ics"',
      "Cache-Control": "public, max-age=3600",
    },
  });
}
