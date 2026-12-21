import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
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
            className="grid scroll-mt-24 items-start gap-8 border-t border-ink/15 py-10 md:grid-cols-[5fr_4fr] md:gap-12 md:py-12"
          >
            <CallWindow call={e.call as Call} title={e.title} platform={e.platform} />
            <div>
              <p className="text-muted">
                {sessionDate(e.date)} · {e.platform}
                {e.time && `, ${e.time}`}
                {e.isPast ? "" : " · Upcoming"}
              </p>
              <h2 className="title-m mt-2">{e.title}</h2>
              {e.partner && <p className="mt-2 text-muted">{e.partner}</p>}
              <p className="mt-4 text-ink/85">{e.description}</p>
              {e.days.length > 0 ? (
                // A multi-day programme: each day with its topics, folded so the page stays scannable.
                <ol className="mt-5 border-t border-ink/15">
                  {e.days.map((d, i) => (
                    <li key={d.title} className="border-b border-ink/10">
                      <details className="group py-3.5 [&_summary::-webkit-details-marker]:hidden">
                        <summary className="flex cursor-pointer list-none items-baseline gap-4">
                          <span className="w-12 shrink-0 text-sm text-muted">Day {i + 1}</span>
                          <span className="flex-1 text-lg tracking-tight group-hover:text-brand">{d.title}</span>
                          <span aria-hidden className="text-muted transition group-open:rotate-45">+</span>
                        </summary>
                        <ul className="mt-3 space-y-1 pl-16 text-ink/80">
                          {d.topics.map((t) => (
                            <li key={t} className="list-disc">
                              {t}
                            </li>
                          ))}
                        </ul>
                      </details>
                    </li>
                  ))}
                </ol>
              ) : (
                <ul className="mt-5 space-y-1.5 text-ink/80">
                  {e.topics.map((t) => (
                    <li key={t} className="border-l-2 border-brand/50 pl-3">
                      {t}
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-6">
                <Speakers e={e} />
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
                {e.highlight && <p className="text-xl font-medium tracking-tight text-brand">{e.highlight}</p>}
                {!e.isPast &&
                  (e.register ? (
                    <a href={e.register} target="_blank" rel="noopener noreferrer" className="ts-button">
                      Register <ArrowUpRight aria-hidden className="size-4" />
                    </a>
                  ) : (
                    <p className="text-muted">Registration opens soon. Join the community to hear first.</p>
                  ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
