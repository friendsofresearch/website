import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpenText, CalendarClock, Database, GraduationCap, HandHeart, Lock } from "lucide-react";
import site from "@/data/site.json";
import calendar from "@/data/calendar.json";
import { getToday } from "@/lib/events";
import { Reveal } from "@/components/motion/Reveal";

type Status = "live" | "building" | "soon";

const statusStyle: Record<Status, { label: string; className: string }> = {
  live: { label: "Live", className: "bg-ok-soft text-ok" },
  building: { label: "In progress", className: "bg-warn-soft text-warn" },
  soon: { label: "Coming soon", className: "bg-brand-soft text-brand-ink" },
};

function Badge({ status, onBrand = false }: { status: Status; onBrand?: boolean }) {
  const s = statusStyle[status];
  return (
    <span
      className={`rounded-full px-3 py-1 font-display text-[0.68rem] font-bold uppercase tracking-wider ${
        onBrand ? "bg-white/15 text-white" : s.className
      }`}
    >
      {s.label}
    </span>
  );
}

const shortDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short" });

const tile = "relative overflow-hidden rounded-[1.75rem] p-7 sm:p-8";

export async function Platform() {
  const today = await getToday();
  const nextDeadlines = calendar.filter((c) => c.kind === "deadline" && c.date >= today).slice(0, 3);

  return (
    <section id="platform" className="pt-28 md:pt-36">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">The FoR platform</p>
          <h2 className="display mt-5 max-w-3xl text-[2.6rem] leading-[1.04] sm:text-6xl">One FoR ID. Four ways in.</h2>
          <p className="mt-5 max-w-[60ch] text-lg text-muted">
            Sign up once at {site.domain} and use the same login for our databases and both programmes.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-6">
          {/* FoR ID: the anchor tile */}
          <Reveal className={`${tile} bg-brand text-white md:col-span-4 md:min-h-[22rem]`}>
            <div aria-hidden className="absolute -right-24 -top-24 size-80 rounded-full border-[40px] border-white/[0.07]" />
            <div aria-hidden className="absolute -bottom-32 right-24 size-72 rounded-full bg-white/[0.06]" />
            <div className="relative flex h-full flex-col">
              <div className="flex items-center justify-between">
                <Image src="/logo.png" alt="" width={64} height={50} className="rounded-xl" />
                <Badge status="soon" onBrand />
              </div>
              <h3 className="mt-auto pt-10 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Your FoR ID</h3>
              <p className="mt-3 max-w-md text-white/85">
                One free account for everything FoR runs. Open the databases, then join the volunteer programme or a
                mentored SRMA cohort without signing up again.
              </p>
              <ol className="mt-7 grid gap-3 text-sm sm:grid-cols-3">
                {["Create your FoR ID", "Unlock the databases", "Join a programme"].map((s, i) => (
                  <li key={s} className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 font-semibold">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white font-display text-xs font-extrabold text-[#0b6fce]">
                      {i + 1}
                    </span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          {/* ICMR STS repository */}
          <Reveal className={`${tile} isolate flex min-h-[22rem] flex-col bg-[#06080d] text-white md:col-span-2`} delay={0.08}>
            {/* Real HeLa-cell micrograph behind a scrim so text stays legible */}
            <Image src="/research/hela-field.jpg" alt="" fill sizes="(min-width: 768px) 400px, 100vw" className="-z-10 object-cover opacity-80" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(6,8,13,0.35)_0%,rgba(6,8,13,0.92)_70%)]" />
            <div className="flex items-start justify-between">
              <span className="grid size-12 place-items-center rounded-2xl bg-white/10 backdrop-blur">
                <BookOpenText className="size-5" />
              </span>
              <span className="rounded-full bg-white/15 px-3 py-1 font-display text-[0.68rem] font-bold uppercase tracking-wider text-white backdrop-blur">
                In progress
              </span>
            </div>
            <h3 className="mt-auto pt-10 font-display text-2xl font-bold">ICMR STS Topic Repository</h3>
            <p className="mt-2 text-white/75">See which ideas actually get selected, so you can shape a stronger proposal.</p>
            <p className="mt-6 flex items-center gap-1.5 text-sm font-semibold">
              <Lock className="size-3.5" /> Members only
            </p>
          </Reveal>

          {/* Opportunities database, with a live preview of real upcoming deadlines */}
          <Reveal className={`${tile} flex flex-col border border-line bg-card md:col-span-2`} delay={0.04}>
            <div className="flex items-start justify-between">
              <span className="grid size-12 place-items-center rounded-2xl bg-brand-soft text-brand-ink">
                <Database className="size-5" />
              </span>
              <Badge status="live" />
            </div>
            <h3 className="mt-6 font-display text-2xl font-bold text-fg">MBBS Opportunities Database</h3>
            <p className="mt-2 text-muted">472 programs, conferences, internships and scholarships, with deadlines.</p>
            {nextDeadlines.length > 0 && (
              <ul className="mt-6 space-y-2">
                {nextDeadlines.map((d) => (
                  <li key={d.title} className="flex items-center gap-3 rounded-2xl bg-surface px-3.5 py-2.5 text-sm">
                    <span className="w-14 shrink-0 font-display text-xs font-bold text-brand-ink">{shortDate(d.date)}</span>
                    <span className="truncate font-semibold text-fg">{d.title}</span>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-auto flex items-center justify-between gap-3 pt-6 text-sm font-semibold">
              <span className="flex items-center gap-1.5 text-fg">
                <Lock className="size-3.5 text-brand-ink" /> Members only
              </span>
              <Link href="/calendar" className="inline-flex items-center gap-1 text-brand-ink hover:underline">
                <CalendarClock className="size-4" /> Calendar
              </Link>
            </div>
          </Reveal>

          {/* Volunteer programme: inverted tile */}
          <Reveal className={`${tile} flex flex-col bg-fg text-bg md:col-span-2`} delay={0.1}>
            <div className="flex items-start justify-between">
              <span className="grid size-12 place-items-center rounded-2xl bg-bg/10">
                <HandHeart className="size-5" />
              </span>
              <span className="rounded-full bg-ok px-3 py-1 font-display text-[0.68rem] font-bold uppercase tracking-wider text-white">
                Live
              </span>
            </div>
            <h3 className="mt-6 font-display text-2xl font-bold">Volunteer Programme</h3>
            <p className="mt-2 opacity-75">Pick duties, get your work reviewed, earn credits and a verifiable certificate.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Creative track", "Data & Outreach track"].map((t) => (
                <span key={t} className="rounded-full border border-bg/20 px-3.5 py-1.5 text-sm font-semibold">
                  {t}
                </span>
              ))}
            </div>
            {site.links.volunteer ? (
              <a
                href={site.links.volunteer}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-1 self-start pt-6 text-sm font-bold hover:underline"
              >
                Open the volunteer portal <ArrowUpRight className="size-4" />
              </a>
            ) : (
              <p className="mt-auto pt-6 text-sm font-semibold opacity-70">Volunteer app and admin app</p>
            )}
          </Reveal>

          {/* Mentorship portal: where the paid SRMA cohorts run */}
          <Reveal className={`${tile} flex flex-col border border-line bg-surface md:col-span-2`} delay={0.16}>
            <div className="flex items-start justify-between">
              <span className="grid size-12 place-items-center rounded-2xl bg-card text-brand-ink">
                <GraduationCap className="size-5" />
              </span>
              <Badge status="soon" />
            </div>
            <h3 className="mt-6 font-display text-2xl font-bold text-fg">Mentorship Portal</h3>
            <p className="mt-2 text-muted">
              Where our paid SRMA cohorts run: your mentor, your teammates, task splits and drafts in one place.
            </p>
            <div className="mt-auto flex flex-wrap gap-2 pt-6">
              {["For paid cohorts", "Mentor & admin apps", "Join with your FoR ID"].map((t) => (
                <span key={t} className="rounded-full border border-line bg-card px-3.5 py-1.5 text-sm font-semibold text-fg">
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
