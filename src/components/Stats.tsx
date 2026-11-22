import site from "@/data/site.json";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";

export function Stats() {
  return (
    <section aria-label="FoR in numbers" className="border-y border-line bg-surface">
      <dl className="container-x grid grid-cols-2 lg:grid-cols-4">
        {site.stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 0.08}
            className={`flex flex-col-reverse gap-2 px-2 py-10 sm:px-6 lg:py-14 ${i % 2 === 1 ? "border-l border-line" : ""} ${i >= 2 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
          >
            <dt className="max-w-[14rem] text-sm text-muted">{s.label}</dt>
            <dd className="display text-5xl sm:text-6xl">
              <CountUp to={s.value} suffix={s.suffix} />
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
