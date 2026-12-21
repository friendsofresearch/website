import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getEvents, type FoREvent } from "@/lib/events";
import { CallWindow, type Call } from "@/components/CallWindow";
import { Reveal } from "@/components/motion/Reveal";

export const sessionDate = (iso: string) =>
  iso
    ? new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })
    : "Dates to be announced";

const initials = (name: string) =>
  name
    .replace(/^Dr\.\s*/, "")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

export function Speakers({ e }: { e: FoREvent }) {
  return (
    <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
      {e.speakers.map((s, j) => (
        <li key={s} className="flex items-center gap-2">
          {e.speakerPhotos[j] ? (
            <Image src={e.speakerPhotos[j]} alt="" width={28} height={28} className="size-7 rounded-full object-cover object-top" />
          ) : (
            <span className="grid size-7 place-items-center rounded-full bg-brand text-[0.65rem] text-white">{initials(s)}</span>
          )}
          <span className="text-sm">{s}</span>
        </li>
      ))}
    </ul>
  );
}

// Every webinar gets the same card: no single session is featured over the others.
export function WebinarCard({ e }: { e: FoREvent }) {
  return (
    <article className="flex h-full flex-col">
      <CallWindow call={e.call as Call} title={e.title} platform={e.platform} compact />
      <p className="mt-5 text-sm text-muted">
        {sessionDate(e.date)} · {e.platform}
        {e.isPast ? "" : " · Upcoming"}
      </p>
      <h3 className="mt-1.5 text-xl font-medium leading-snug tracking-tight sm:text-2xl">
        <Link href={`/webinars#${e.slug}`} className="hover:text-brand">
          {e.title}
        </Link>
      </h3>
      <div className="mt-4">
        <Speakers e={e} />
      </div>
      {(e.highlight || (!e.isPast && e.register)) && (
        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-5">
          {e.highlight && <p className="text-lg font-medium tracking-tight text-brand">{e.highlight}</p>}
          {!e.isPast && e.register && (
            <a href={e.register} target="_blank" rel="noopener noreferrer" className="ts-button !text-[0.95rem]">
              Register <ArrowUpRight aria-hidden className="size-4" />
            </a>
          )}
        </div>
      )}
    </article>
  );
}

export async function Sessions() {
  const events = await getEvents();

  return (
    <section id="sessions" aria-labelledby="sessions-title" className="bg-paper-2 pb-20 pt-20 md:pb-28 md:pt-28">
      <div className="container-x grid gap-y-6 md:grid-cols-[3fr_5fr]">
        <Reveal>
          <h2 id="sessions-title" className="title-l">
            Everything happens on a call.
          </h2>
        </Reveal>
        <Reveal delay={0.06} className="md:pl-[clamp(1rem,2.4vw,2.5rem)] md:pt-3">
          <p className="lede max-w-[46ch] text-muted">
            We&apos;re online only. Webinars, cohort meetings and mentoring run on Google Meet and Zoom, so it
            doesn&apos;t matter where in the world you study.
          </p>
        </Reveal>
      </div>

      {events.length === 0 ? (
        <p className="container-x mt-10 text-muted">No webinars yet. Check the calendar for what&apos;s next.</p>
      ) : (
        <div className="container-x mt-10 grid gap-x-8 gap-y-12 md:mt-12 md:grid-cols-2 [&>*]:min-w-0">
          {events.map((e, i) => (
            <Reveal key={e.slug} delay={i * 0.05}>
              <WebinarCard e={e} />
            </Reveal>
          ))}
        </div>
      )}

      <div className="container-x mt-12 flex flex-wrap gap-x-8 gap-y-3 text-lg">
        <Link href="/webinars" className="link inline-flex items-center gap-1.5">
          All webinars <ArrowRight aria-hidden className="size-4" />
        </Link>
        <Link href="/calendar" className="link inline-flex items-center gap-1.5">
          Calendar <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
    </section>
  );
}
