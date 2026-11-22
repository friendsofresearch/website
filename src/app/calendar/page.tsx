import type { Metadata } from "next";
import { CalendarArrowDown } from "lucide-react";
import site from "@/data/site.json";
import { getCalendarItems, getToday } from "@/lib/events";
import { CalendarView } from "@/components/calendar/CalendarView";

export const metadata: Metadata = {
  title: "Calendar",
  description: "FoR sessions, research application deadlines and conferences for Indian MBBS students, in one calendar.",
};

export default async function CalendarPage() {
  const today = await getToday();
  const origin = `https://${site.domain}`;

  return (
    <div className="container-x pb-8 pt-32 md:pt-40">
      <div className="rise flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="display text-[2.75rem] leading-[1.02] sm:text-6xl lg:text-7xl">
            Research <span className="text-brand-ink">calendar.</span>
          </h1>
          <p className="mt-5 max-w-[56ch] text-lg text-muted">
            FoR sessions, application deadlines and conferences worth knowing about. Deadlines come from our
            opportunities database. Always confirm on the official page.
          </p>
        </div>
        <a href="/calendar.ics" className="btn-quiet">
          <CalendarArrowDown className="size-4" /> Subscribe (.ics)
        </a>
      </div>

      <div className="mt-12">
        <CalendarView items={getCalendarItems()} today={today} origin={origin} />
      </div>
    </div>
  );
}
