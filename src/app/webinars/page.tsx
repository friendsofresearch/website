import type { Metadata } from "next";
import { getEvents } from "@/lib/events";
import { CallWindow, type Call } from "@/components/CallWindow";
import { Speakers, sessionDate } from "@/components/Sessions";

export const metadata: Metadata = {
  title: "Webinars",
  description: "Every free Friends of Research webinar: applications, SOPs, CVs and research, from people who have been through it.",
};

// All webinars at equal weight, newest upcoming first, then past sessions.
export default async function WebinarsPage() {
  const events = await getEvents();

  return (
    <div className="bg-paper pb-20 md:pb-28">
      <header className="container-x grid gap-y-6 pt-32 md:grid-cols-[3fr_5fr] md:pt-40">
        <h1 className="title-l rise">Webinars</h1>
        <p className="lede rise max-w-[46ch] text-muted md:pl-[clamp(1rem,2.4vw,2.5rem)] md:pt-3" style={{ "--d": "0.08s" } as React.CSSProperties}>
          Free online sessions on applications, SOPs, CVs and research, led by people who have been through them. Open
          to medical students and graduates anywhere.
        </p>
      </header>

      <div className="container-x mt-12 md:mt-16">
        {events.map((e) => (
          <article
            key={e.slug}
            id={e.slug}
            className="grid scroll-mt-24 gap-8 border-t border-ink/15 py-10 md:grid-cols-[5fr_4fr] md:gap-12 md:py-12"
          >
            <CallWindow call={e.call as Call} title={e.title} platform={e.platform} />
            <div>
              <p className="text-muted">
                {sessionDate(e.date)} · {e.platform}, {e.time}
                {e.isPast ? "" : " · Upcoming"}
              </p>
              <h2 className="title-m mt-2">{e.title}</h2>
              {e.partner && <p className="mt-2 text-muted">{e.partner}</p>}
              <p className="mt-4 text-ink/85">{e.description}</p>
              <ul className="mt-5 space-y-1.5 text-ink/80">
                {e.topics.map((t) => (
                  <li key={t} className="border-l-2 border-brand/50 pl-3">
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Speakers e={e} />
              </div>
              {e.highlight && <p className="mt-5 text-xl font-medium tracking-tight text-brand">{e.highlight}</p>}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
