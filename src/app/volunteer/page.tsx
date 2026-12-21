import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import site from "@/data/site.json";

export const metadata: Metadata = {
  title: "Volunteer",
  description: "Volunteer with Friends of Research: pick duties, get your work reviewed, earn credits and a verifiable certificate.",
};

const tracks = [
  { name: "Creative", body: "Posters, decks, video and writing for sessions and cohorts." },
  { name: "Data & Outreach", body: "Building our opportunity databases and bringing FoR to new colleges." },
];

const steps = [
  { title: "Apply", body: "Pick a track and tell us what you'd like to work on." },
  { title: "Take on duties", body: "Choose tasks from the portal that fit your time." },
  { title: "Get reviewed", body: "A lead reviews each piece of work before it counts." },
  { title: "Earn a certificate", body: "Credits add up to a certificate anyone can verify online." },
];

export default function VolunteerPage() {
  const portal = site.links.volunteerPortal;
  return (
    <div className="bg-paper pb-20 md:pb-28">
      <header className="container-x grid gap-y-6 pt-32 md:grid-cols-[3fr_5fr] md:pt-40">
        <h1 className="title-l rise">Volunteer</h1>
        <div className="rise md:pl-[clamp(1rem,2.4vw,2.5rem)] md:pt-3" style={{ "--d": "0.08s" } as React.CSSProperties}>
          <p className="lede max-w-[46ch] text-muted">
            FoR is run entirely by volunteers. Do real work for a research community, get it reviewed, and leave with a
            certificate that proves it.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            {portal ? (
              <>
                <a href={`${portal}/join`} className="ts-button">
                  Apply to volunteer <ArrowUpRight aria-hidden className="size-4" />
                </a>
                <a href={`${portal}/login`} className="link text-lg">
                  Volunteer log in
                </a>
              </>
            ) : (
              <a href={site.links.whatsapp} target="_blank" rel="noopener noreferrer" className="ts-button">
                Ask about volunteering <ArrowUpRight aria-hidden className="size-4" />
              </a>
            )}
          </div>
        </div>
      </header>

      <section aria-labelledby="tracks" className="container-x mt-16 grid gap-10 border-t hairline pt-10 md:mt-20 md:grid-cols-[3fr_5fr]">
        <h2 id="tracks" className="title-m">Two tracks</h2>
        <ul className="grid gap-8 sm:grid-cols-2 md:pl-[clamp(1rem,2.4vw,2.5rem)]">
          {tracks.map((t) => (
            <li key={t.name}>
              <p className="text-2xl font-medium tracking-tight">{t.name}</p>
              <p className="mt-2 text-muted">{t.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="how" className="container-x mt-16 grid gap-10 border-t hairline pt-10 md:grid-cols-[3fr_5fr]">
        <h2 id="how" className="title-m">How it works</h2>
        <ol className="divide-y divide-ink/10 border-y border-ink/10 md:ml-[clamp(1rem,2.4vw,2.5rem)]">
          {steps.map((s) => (
            <li key={s.title} className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
              <p className="text-lg">{s.title}</p>
              <p className="text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
