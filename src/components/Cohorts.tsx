import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FileText, GraduationCap, IndianRupee, Users } from "lucide-react";
import cohorts from "@/data/cohorts.json";
import site from "@/data/site.json";
import { creditBySlug, shortCredit } from "@/lib/credits";
import { Reveal } from "@/components/motion/Reveal";
import { ScrollRow } from "@/components/motion/ScrollRow";

const steps = [
  { title: "Join a cohort", body: "5 to 10 students and one scientist mentor, matched by field." },
  { title: "Split the review", body: "Your mentor divides the SRMA into parts: search, screening, extraction, analysis, writing." },
  { title: "Publish as co-authors", body: "Every student is a named co-author on the manuscript you write together." },
];

export function Cohorts() {
  const f = cohorts.featured;
  const img = creditBySlug[f.image];

  return (
    <section id="cohorts" aria-labelledby="cohorts-title" className="pt-28 md:pt-36">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">SRMA cohorts</p>
          <h2 id="cohorts-title" className="display mt-5 max-w-3xl text-[2.6rem] leading-[1.04] sm:text-6xl">
            Write your first paper, as a team.
          </h2>
          <p className="mt-5 max-w-[60ch] text-lg text-muted">
            Paid cohorts where a scientist guides a small group of students through a systematic review and
            meta-analysis, from first search to finished manuscript.
          </p>
        </Reveal>

        {/* Featured: the Neurology cohort, starting January */}
        <Reveal className="mt-14 grid overflow-hidden rounded-[2.25rem] border border-line bg-card lg:grid-cols-[1.05fr_1fr]" delay={0.06}>
          <div className="relative min-h-[20rem] bg-[#06080d] lg:min-h-[34rem]">
            <Image src={img.src} alt={img.caption} fill sizes="(min-width: 1024px) 620px, 100vw" className="object-cover" />
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(6,8,13,0.85)_100%)]" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
              <p className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">{f.field}</p>
              <Link href="/credits" className="text-[0.7rem] text-white/50 hover:text-white/80">
                {shortCredit(f.image)}
              </Link>
            </div>
          </div>

          <div className="flex flex-col p-7 sm:p-10">
            <span className="self-start rounded-full bg-ok-soft px-3 py-1 font-display text-[0.7rem] font-bold uppercase tracking-wider text-ok">
              {f.status}
            </span>
            <h3 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-fg sm:text-4xl">
              {f.field} SRMA cohort
            </h3>
            <dl className="mt-7 grid gap-4 sm:grid-cols-2">
              {[
                { icon: GraduationCap, label: "Mentor", value: f.mentor },
                { icon: Users, label: "Cohort size", value: f.size },
                { icon: FileText, label: "Output", value: f.output },
                { icon: IndianRupee, label: "Fee", value: "Paid. Shared when enrolment opens" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="rounded-2xl bg-surface p-4">
                  <dt className="flex items-center gap-2 text-xs font-bold text-muted">
                    <Icon className="size-4 text-brand-ink" /> {label}
                  </dt>
                  <dd className="mt-1.5 font-semibold leading-snug text-fg">{value}</dd>
                </div>
              ))}
            </dl>

            <ol className="mt-8 space-y-4">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand font-display text-sm font-extrabold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-display font-bold text-fg">{s.title}</p>
                    <p className="text-sm text-muted">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-9">
              <a href={site.links.whatsapp} target="_blank" rel="noopener noreferrer" className="btn">
                Register interest <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-20" delay={0.04}>
          <h3 className="font-display text-2xl font-bold text-fg">More cohorts coming soon</h3>
          <p className="mt-2 text-muted">Same format, new fields. Join the community to hear first.</p>
        </Reveal>
      </div>

      <Reveal className="mt-4" delay={0.08}>
        <ScrollRow label="upcoming cohorts">
          <ul className="flex w-max snap-x snap-mandatory gap-5 px-4 sm:px-6 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
            {cohorts.upcoming.map((c) => {
              const im = creditBySlug[c.image];
              return (
                <li key={c.field} className="group w-[72vw] max-w-[19rem] shrink-0 snap-start sm:w-[19rem]">
                  <figure>
                    <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-[#06080d]">
                      <Image
                        src={im.src}
                        alt={im.caption}
                        fill
                        sizes="(min-width: 640px) 304px, 72vw"
                        className="object-cover opacity-90 transition duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06] group-hover:opacity-100"
                      />
                    </div>
                    <figcaption className="mt-4 px-1">
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-display text-xl font-bold text-fg">{c.field}</p>
                        <span className="rounded-full bg-brand-soft px-2.5 py-1 font-display text-[0.65rem] font-bold uppercase tracking-wider text-brand-ink">
                          Coming soon
                        </span>
                      </div>
                      <Link href="/credits" className="mt-1.5 block text-xs text-muted/80 hover:text-brand-ink">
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
      <div className="container-x mt-16">
        <Reveal className="grid gap-4 rounded-[1.75rem] border border-line bg-surface p-7 sm:p-9 md:grid-cols-2 md:gap-10">
          <div>
            <p className="font-display text-lg font-bold text-fg">Always free</p>
            <p className="mt-2 text-muted">
              The community, the opportunities database, the ICMR STS repository, our online sessions and every
              resource we publish.
            </p>
          </div>
          <div>
            <p className="font-display text-lg font-bold text-fg">Paid</p>
            <p className="mt-2 text-muted">
              SRMA cohorts, run through our mentorship portal, where a scientist gives your team sustained, hands-on
              time.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
