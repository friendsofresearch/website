import site from "@/data/site.json";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";

// First scroll: what FoR is, then the four numbers that back it up.
export function Stats() {
  return (
    <section aria-label="FoR in brief" className="bg-paper pt-16 md:pt-24">
      <div className="container-x grid gap-y-10 md:grid-cols-[3fr_5fr]">
        <Reveal className="md:col-start-2 md:pl-[clamp(1rem,2.4vw,2.5rem)]">
          <p className="title-m max-w-[30ch]">
            We bring research culture to medical colleges that don&apos;t have one yet.{" "}
            <span className="text-muted">Everything happens online, and most of it is free.</span>
          </p>
        </Reveal>
      </div>

      <dl className="container-x mt-10 grid grid-cols-2 md:mt-14 lg:grid-cols-4">
        {site.stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 0.06}
            className={`flex flex-col-reverse justify-end gap-3 border-t hairline py-8 pr-6 ${i % 2 === 1 ? "pl-5 sm:pl-8" : ""} ${i === 2 ? "lg:pl-8" : ""} ${i > 0 ? "lg:border-l lg:pl-8" : ""} ${i % 2 === 1 ? "border-l" : ""}`}
          >
            <dt className="max-w-[16rem] text-muted">{s.label}</dt>
            <dd className="text-[clamp(3rem,6vw,5.5rem)] font-medium leading-none tracking-[-0.03em]">
              <CountUp to={s.value} suffix={s.suffix} />
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
