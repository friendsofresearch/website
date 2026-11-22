import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MonitorPlay } from "lucide-react";
import { getEvents } from "@/lib/events";
import { Reveal } from "@/components/motion/Reveal";

const parts = (iso: string) => {
  const d = new Date(`${iso}T00:00:00`);
  return {
    day: d.toLocaleDateString("en-IN", { day: "2-digit" }),
    month: d.toLocaleDateString("en-IN", { month: "short" }),
    year: d.getFullYear(),
  };
};

const initials = (name: string) =>
  name
    .replace(/^Dr\.\s*/, "")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

export async function Sessions() {
  const events = await getEvents();

  return (
    <section id="sessions" className="pt-28 md:pt-36">
      <div className="container-x">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="display max-w-3xl text-[2.6rem] leading-[1.04] sm:text-6xl">
              Hear it from people who&apos;ve been through it.
            </h2>
            <p className="mt-5 max-w-[60ch] text-lg text-muted">
              Free online sessions on applications, SOPs and CVs, led by students and doctors who got in.
            </p>
          </div>
          <Link href="/calendar" className="btn-quiet">
            Full calendar <ArrowRight className="size-4" />
          </Link>
        </Reveal>

        {events.length === 0 && <p className="mt-12 text-muted">No sessions yet. Check the calendar for what&apos;s next.</p>}

        <div className="mt-14 space-y-4">
          {events.map((e, i) => {
            const p = parts(e.date);
            return (
              <Reveal
                as="article"
                key={e.slug}
                delay={i * 0.06}
                className="group grid gap-8 rounded-[1.75rem] border border-line bg-card p-7 transition-colors duration-500 hover:border-brand/40 sm:p-9 lg:grid-cols-[9rem_1fr_17rem]"
              >
                {/* Date block */}
                <div className="flex items-baseline gap-3 lg:flex-col lg:gap-0">
                  <span className="display text-6xl text-brand-ink lg:text-7xl">{p.day}</span>
                  <span className="font-display text-lg font-bold text-fg">
                    {p.month} {p.year}
                  </span>
                  <span className={`mt-0 text-xs font-bold uppercase tracking-wider lg:mt-3 ${e.isPast ? "text-muted" : "text-ok"}`}>
                    {e.isPast ? "Past session" : "Upcoming"}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold leading-snug text-fg sm:text-[1.7rem]">{e.title}</h3>
                  <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <MonitorPlay className="size-4 text-brand-ink" /> {e.platform}, {e.time}
                    </span>
                    {e.partner && <span>{e.partner}</span>}
                  </p>
                  <p className="mt-5 max-w-[62ch] text-fg/85">{e.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {e.topics.map((t) => (
                      <li key={t} className="rounded-full bg-surface px-3.5 py-1.5 text-sm text-fg/85">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Speakers + outcome */}
                <div className="flex flex-col justify-between gap-6 rounded-[1.25rem] bg-surface p-5">
                  <div>
                    <p className="text-xs font-bold text-muted">{e.speakers.length > 1 ? "Speakers" : "Speaker"}</p>
                    <ul className="mt-3 space-y-2.5">
                      {e.speakers.map((s, j) => (
                        <li key={s} className="flex items-center gap-3 text-sm font-semibold text-fg">
                          {e.speakerPhotos[j] ? (
                            <Image
                              src={e.speakerPhotos[j]}
                              alt=""
                              width={36}
                              height={36}
                              className="size-9 rounded-full object-cover object-top"
                            />
                          ) : (
                            <span className="grid size-9 place-items-center rounded-full bg-brand font-display text-xs font-extrabold text-white">
                              {initials(s)}
                            </span>
                          )}
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {e.highlight && (
                    <p className="border-t border-line pt-4 font-display text-xl font-extrabold text-brand-ink">{e.highlight}</p>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
