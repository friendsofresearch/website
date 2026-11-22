import Image from "next/image";
import { ArrowUpRight, Plus } from "lucide-react";
import team from "@/data/team.json";
import site from "@/data/site.json";
import { Reveal } from "@/components/motion/Reveal";

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

export function Team() {
  return (
    <section id="team" className="pt-28 md:pt-36">
      <div className="container-x">
        <Reveal>
          <h2 className="display max-w-3xl text-[2.6rem] leading-[1.04] sm:text-6xl">The students behind FoR.</h2>
        </Reveal>

        {/* Staggered portrait row: alternate cards sit lower on desktop for rhythm. */}
        <div className="mt-14 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {team.founders.map((f, i) => (
            <Reveal as="article" key={f.name} delay={i * 0.08} className={`group ${i % 2 === 1 ? "lg:mt-16" : ""}`}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-surface">
                <Image
                  src={f.photo}
                  alt={f.name}
                  fill
                  sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 92vw"
                  className="object-cover object-top transition duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-fg">{f.name}</h3>
              <p className="mt-1 text-sm font-bold text-brand-ink">{f.role}</p>
              <p className="mt-1 text-sm text-muted">
                {f.batch}, {f.college}
              </p>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <h3 className="font-display text-2xl font-bold text-fg">Core team</h3>
            <ul className="mt-6 space-y-5">
              {team.core.map((p) => (
                <li key={p.name} className="flex items-center gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand font-display font-extrabold text-white">
                    {initials(p.name)}
                  </span>
                  <div>
                    <p className="font-display font-bold text-fg">{p.name}</p>
                    <p className="text-sm text-muted">
                      {p.role}, {p.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08} className="rounded-[1.75rem] border border-dashed border-line p-7 sm:p-8">
            <h3 className="font-display text-2xl font-bold text-fg">Open roles</h3>
            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              {team.openRoles.map((r) => (
                <li key={r.role} className="rounded-2xl bg-surface p-4">
                  <Plus className="size-4 text-brand-ink" />
                  <p className="mt-3 font-display text-sm font-bold text-fg">{r.role}</p>
                  <p className="mt-1 text-xs text-muted">{r.detail}</p>
                </li>
              ))}
            </ul>
            <a
              href={site.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-brand-ink hover:underline"
            >
              Message us on LinkedIn <ArrowUpRight className="size-4" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
