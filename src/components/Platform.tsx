import { ArrowUpRight } from "lucide-react";
import calendar from "@/data/calendar.json";
import site from "@/data/site.json";
import { getToday } from "@/lib/events";
import { Reveal } from "@/components/motion/Reveal";
import sts from "@/data/icmr-sts.json";

const stsCount = sts.length;

const shortDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short" });

type Row = {
  name: string;
  body: string;
  status: string;
  access: string;
  extra?: React.ReactNode;
  href?: string;
  hrefLabel?: string;
};

export async function Platform() {
  const today = await getToday();
  const nextDeadlines = calendar.filter((c) => c.kind === "deadline" && c.date >= today).slice(0, 3);

  const rows: Row[] = [
    {
      name: "MBBS Opportunities Database",
      body: "472 programmes, conferences, internships and scholarships, with their deadlines.",
      status: "Live",
      access: "Free",
      href: "/opportunities",
      hrefLabel: "Open the database",
      extra:
        nextDeadlines.length > 0 ? (
          <ul className="mt-4 space-y-1.5 text-sm">
            {nextDeadlines.map((d) => (
              <li key={d.title} className="flex gap-3">
                <span className="w-14 shrink-0 text-brand">{shortDate(d.date)}</span>
                <span className="truncate text-ink/80">{d.title}</span>
              </li>
            ))}
          </ul>
        ) : null,
    },
    {
      name: "ICMR STS Selected Topics",
      body: `${stsCount} topics selected for the ICMR Short Term Studentship, searchable by department and college.`,
      status: "Live",
      access: "Free",
      href: "/icmr-sts",
      hrefLabel: "Search the topics",
    },
    {
      name: "Volunteer Programme",
      body: "Pick duties on the Creative or the Data & Outreach track, get your work reviewed, earn credits and a verifiable certificate.",
      status: "Live",
      access: "Free",
      href: "/volunteer",
      hrefLabel: "How volunteering works",
    },
    {
      name: "Mentorship Portal",
      body: "Where SRMA cohorts run: your mentor, your teammates, task splits and drafts in one place.",
      status: "Coming soon",
      access: "For paid cohorts",
    },
  ];

  return (
    <section id="platform" aria-labelledby="platform-title" className="bg-paper pt-20 md:pt-28">
      <div className="container-x grid gap-y-8 md:grid-cols-[3fr_5fr]">
        <Reveal>
          <h2 id="platform-title" className="title-l">
            Free tools,
            <br />
            open to all.
          </h2>
        </Reveal>
        <Reveal delay={0.06} className="md:pl-[clamp(1rem,2.4vw,2.5rem)] md:pt-3">
          <p className="lede max-w-[46ch] text-muted">
            Everything lives on {site.domain}. The databases are free and open, with no account needed.
          </p>
        </Reveal>
      </div>

      <div className="container-x mt-10 md:mt-12">
        <div className="hidden grid-cols-[3fr_3fr_1fr_1.3fr] gap-6 border-b border-ink/15 pb-3 text-sm text-muted md:grid">
          <span>Tool</span>
          <span>What it does</span>
          <span>Status</span>
          <span>Access</span>
        </div>
        {rows.map((r, i) => (
          <Reveal
            key={r.name}
            delay={i * 0.04}
            className="grid gap-x-6 gap-y-2 border-b border-ink/15 py-8 md:grid-cols-[3fr_3fr_1fr_1.3fr] md:py-10"
          >
            <h3 className="text-2xl font-medium leading-tight tracking-tight [overflow-wrap:anywhere] sm:text-3xl">{r.name}</h3>
            <div>
              <p className="text-ink/85">{r.body}</p>
              {r.extra}
              {r.href && (
                <a href={r.href} className="link mt-4 inline-flex items-center gap-1 text-brand">
                  {r.hrefLabel} <ArrowUpRight aria-hidden className="size-4" />
                </a>
              )}
            </div>
            <p className="text-ink/80">
              <span className="md:hidden text-muted">Status: </span>
              {r.status}
            </p>
            <p className="text-ink/80">
              <span className="md:hidden text-muted">Access: </span>
              {r.access}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
