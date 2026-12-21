import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import team from "@/data/team.json";
import site from "@/data/site.json";
import { Reveal } from "@/components/motion/Reveal";

export function Team() {
  return (
    <section id="team" aria-labelledby="team-title" className="bg-paper pt-20 md:pt-28">
      <div className="container-x">
        <Reveal>
          <h2 id="team-title" className="title-l max-w-[14ch]">
            The students behind FoR.
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:mt-12 lg:grid-cols-4">
          {team.founders.map((f, i) => (
            <Reveal as="article" key={f.name} delay={i * 0.06} className={`group ${i % 2 === 1 ? "lg:mt-12" : ""}`}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-paper-2">
                <Image
                  src={f.photo}
                  alt={f.name}
                  fill
                  sizes="(min-width: 1024px) 22vw, 46vw"
                  className="object-cover object-top grayscale-[0.25] transition duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] group-hover:grayscale-0"
                />
              </div>
              <h3 className="mt-4 text-xl font-medium tracking-tight">{f.name}</h3>
              <p className="mt-0.5 text-brand">{f.role}</p>
              <p className="mt-0.5 text-sm text-muted">
                {f.batch}, {f.college}
              </p>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-12 border-t hairline pt-10 md:grid-cols-[3fr_5fr]">
          <Reveal>
            <h3 className="title-m">Core team</h3>
            <ul className="mt-6 space-y-4">
              {team.core.map((p) => (
                <li key={p.name}>
                  <p className="text-lg">{p.name}</p>
                  <p className="text-muted">
                    {p.role}, {p.detail}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.06} className="md:pl-[clamp(1rem,2.4vw,2.5rem)]">
            <h3 className="title-m">We&apos;re looking for</h3>
            <ul className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
              {team.openRoles.map((r) => (
                <li key={r.role} className="grid gap-1 py-4 sm:grid-cols-[1fr_1.2fr] sm:gap-6">
                  <p className="text-lg">{r.role}</p>
                  <p className="text-muted">{r.detail}</p>
                </li>
              ))}
            </ul>
            <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="link mt-6 inline-flex items-center gap-1 text-brand">
              Message us on LinkedIn <ArrowUpRight aria-hidden className="size-4" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
