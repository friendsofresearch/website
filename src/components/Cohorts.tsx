import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import cohorts from "@/data/cohorts.json";
import site from "@/data/site.json";
import { creditBySlug, shortCredit } from "@/lib/credits";
import { Reveal } from "@/components/motion/Reveal";
import { ScrollRow } from "@/components/motion/ScrollRow";
import { CallWindow, type Call } from "@/components/CallWindow";

export function Cohorts() {
  const f = cohorts.featured;
  const img = creditBySlug[f.image];
  const facts = [
    { label: "Status", value: f.status },
    { label: "Started", value: f.starts.replace(/^Started /, "") },
    { label: "Mentor", value: f.mentor },
    { label: "Cohort size", value: f.size },
    { label: "You leave with", value: f.output },
    { label: "Fee", value: "Paid. Shared when enrolment opens" },
  ];

  return (
    <section id="cohorts" aria-labelledby="cohorts-title" className="bg-paper pb-20 pt-20 md:pb-28 md:pt-28">
      <div className="container-x grid gap-y-8 md:grid-cols-[3fr_5fr]">
        <Reveal>
          <h2 id="cohorts-title" className="title-l">
            Write your first paper, as a team.
          </h2>
        </Reveal>
        <Reveal delay={0.06} className="md:pl-[clamp(1rem,2.4vw,2.5rem)] md:pt-3">
          <p className="lede max-w-[46ch] text-muted">
            In an SRMA cohort, a scientist guides a small group, from medical students to residents, through a systematic
            review and meta-analysis, from the first search to a finished manuscript. Members join from anywhere.
          </p>
        </Reveal>
      </div>

      {/* Featured: the Neurology cohort. The micrograph gets the room. */}
      <Reveal className="container-x mt-10 md:mt-12" delay={0.04}>
        <article className="grid overflow-hidden rounded-[1.75rem] bg-night text-on-night lg:grid-cols-[7fr_5fr]">
          <div className="relative min-h-[22rem] lg:min-h-[40rem]">
            <Image src={img.src} alt={img.caption} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(5,10,19,0.8)_100%)]" />
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6 sm:p-9">
              <h3 className="title-l">{f.field}</h3>
              <Link href="/credits" className="text-xs text-on-night/50 hover:text-on-night/80">
                {shortCredit(f.image)}
              </Link>
            </div>
          </div>

          <div className="flex flex-col p-7 sm:p-10">
            <p className="title-m">Our first cohort is running, and it&apos;s full.</p>
            <dl className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {facts.map((x) => (
                <div key={x.label} className="grid grid-cols-[8.5rem_1fr] gap-4 py-3.5">
                  <dt className="text-on-night/55">{x.label}</dt>
                  <dd>{x.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-auto pt-10">
              <a href={site.links.whatsapp} target="_blank" rel="noopener noreferrer" className="ts-button is-paper">
                Hear about the next cohort <ArrowUpRight aria-hidden className="size-4" />
              </a>
            </div>
          </div>
        </article>
      </Reveal>

      {/* Inside the running cohort: rebuilt from real sessions, attendees blurred. */}
      <div className="container-x mt-10 grid gap-x-6 gap-y-8 md:mt-12 md:grid-cols-2 [&>*]:min-w-0">
        {f.sessions.map((x) => (
          <Reveal key={x.title} delay={0.04}>
            <CallWindow call={x.call as Call} title={x.title} platform={x.platform} compact />
            <p className="mt-3 text-sm text-muted">{x.title}</p>
          </Reveal>
        ))}
      </div>

      <Reveal className="container-x mt-12 md:mt-16" delay={0.04}>
        <h3 className="title-m">Next fields</h3>
        <p className="mt-2 text-muted">Same format, new subjects. Join the community to hear first.</p>
      </Reveal>

      <Reveal className="mt-2" delay={0.08}>
        <ScrollRow label="upcoming cohorts">
          <ul className="flex w-max snap-x snap-mandatory gap-5 px-5 sm:px-8 lg:px-[max(3rem,calc((100vw-88rem)/2+3rem))]">
            {cohorts.upcoming.map((c) => {
              const im = creditBySlug[c.image];
              return (
                <li key={c.field} className="group w-[72vw] max-w-[20rem] shrink-0 snap-start sm:w-[20rem]">
                  <figure>
                    <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-night">
                      <Image
                        src={im.src}
                        alt={im.caption}
                        fill
                        sizes="(min-width: 640px) 320px, 72vw"
                        className="object-cover transition duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                      />
                    </div>
                    <figcaption className="mt-4">
                      <p className="text-xl">{c.field}</p>
                      <Link href="/credits" className="mt-1 block text-xs text-muted hover:text-ink">
                        {shortCredit(c.image)}
                      </Link>
                    </figcaption>
                  </figure>
                </li>
              );
            })}
          </ul>
        </ScrollRow>
      </Reveal>

      {/* Free vs paid, stated plainly */}
      <div className="container-x mt-14 grid gap-10 border-t hairline pt-10 md:grid-cols-[3fr_5fr]">
        <p className="title-m">What&apos;s free, and what isn&apos;t.</p>
        <div className="grid gap-8 sm:grid-cols-2 md:pl-[clamp(1rem,2.4vw,2.5rem)]">
          <div>
            <p className="text-lg font-medium">Always free</p>
            <p className="mt-2 text-muted">
              The community, the opportunities database, the ICMR STS topic directory, our online sessions and every resource
              we publish.
            </p>
          </div>
          <div>
            <p className="text-lg font-medium">Paid</p>
            <p className="mt-2 text-muted">
              SRMA cohorts, run through our mentorship portal, where a scientist gives your team sustained, hands-on time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
