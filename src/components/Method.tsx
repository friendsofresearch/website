"use client";

import { useEffect, useRef, useState } from "react";
import { DIAMOND_Y, LABEL_X, NULL_X, pooled, rowY, studies, xOf } from "@/components/plot/studies";

// How a cohort writes one paper. The hero's forest plot is carried down the page and built
// step by step as the reader scrolls: question, search, screen, extract, pool, write.

const steps = [
  {
    title: "Ask one clear question",
    body: "Your mentor helps the team narrow a broad interest into one question a review can answer, and writes it down before anyone searches.",
  },
  {
    title: "Search every database",
    body: "PubMed, Embase, Scopus and more, with one written search strategy that anyone could repeat.",
  },
  {
    title: "Screen what you find",
    body: "Every record is checked against the same written criteria, ideally by two people. Most are excluded. The few that fit move on.",
  },
  {
    title: "Extract the numbers",
    body: "Each included study is read in full and its results are recorded the same way, then double-checked.",
  },
  {
    title: "Pool them into one answer",
    body: "A meta-analysis combines the studies. The diamond is the result: clearer than any single study.",
  },
  {
    title: "Write it, together",
    body: "The team writes the manuscript and every student is a named co-author. Publication still depends on peer review.",
  },
];

// Deterministic "records": the search turns up far more than survives screening.
function rand(seed: number) {
  let t = seed;
  return () => {
    t = (t * 1664525 + 1013904223) % 4294967296;
    return t / 4294967296;
  };
}
const r = rand(42);
const records = Array.from({ length: 72 }, () => ({ x: 420 + r() * 540, y: 40 + r() * 470 }));
const KEPT = [3, 11, 19, 26, 34, 41, 50, 58, 66]; // records that become the 9 included studies

const ease = "cubic-bezier(0.16, 1, 0.3, 1)";

function Plot({ a }: { a: number }) {
  const d = pooled;
  return (
    <svg viewBox="380 0 620 560" className="size-full text-on-night" role="img" aria-label={`Illustration of step ${a + 1}: ${steps[a].title}`}>
      {/* The page appears around the figure at the last step. */}
      <g style={{ opacity: a >= 5 ? 1 : 0, transition: `opacity 0.8s ${ease}` }}>
        <rect x={396} y={8} width={588} height={544} rx={6} fill="none" stroke="currentColor" strokeOpacity={0.35} />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={430} y={36 + i * 16} width={i === 2 ? 300 : 520} height={6} rx={3} fill="currentColor" fillOpacity={0.22} />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={430} y={480 + i * 14} width={i === 3 ? 260 : 520} height={5} rx={2.5} fill="currentColor" fillOpacity={0.16} />
        ))}
      </g>

      <g
        style={{
          transformOrigin: "690px 280px",
          transform: a >= 5 ? "scale(0.7)" : "none",
          transition: `transform 1s ${ease}`,
        }}
      >
        <line x1={NULL_X} x2={NULL_X} y1={24} y2={DIAMOND_Y + 30} stroke="currentColor" strokeOpacity={0.35} strokeDasharray="3 5" />

        {/* Records from the search */}
        {records.map((p, i) => {
          const k = KEPT.indexOf(i);
          const kept = k >= 0;
          const visible = a >= 1 && (a < 2 || kept);
          const placed = kept && a >= 3;
          const s = kept ? studies[k] : null;
          const tx = placed && s ? xOf(s.effect) : p.x;
          const ty = placed ? rowY(k) : p.y;
          return (
            <g
              key={i}
              style={{
                transform: `translate(${tx}px, ${ty}px)`,
                opacity: visible ? 1 : a >= 2 ? 0.07 : 0,
                transition: `transform 0.9s ${ease} ${placed ? k * 0.05 : 0}s, opacity 0.6s ${ease} ${(i % 12) * 0.02}s`,
              }}
            >
              {s && (
                <line
                  x1={-s.half * 230}
                  x2={s.half * 230}
                  y1={0}
                  y2={0}
                  stroke="currentColor"
                  strokeWidth={1.4}
                  style={{ transform: `scaleX(${placed ? 1 : 0})`, transition: `transform 0.7s ${ease} ${0.3 + k * 0.05}s` }}
                />
              )}
              <rect
                x={-5}
                y={-5}
                width={10}
                height={10}
                fill={placed ? "var(--brand)" : "currentColor"}
                style={{
                  transform: placed && s ? `scale(${(7 + s.weight * 9) / 10})` : "scale(0.95)",
                  transition: `transform 0.7s ${ease}, fill 0.4s`,
                }}
              />
            </g>
          );
        })}

        {studies.map((s, i) => (
          <text
            key={s.label}
            x={LABEL_X}
            y={rowY(i) + 5}
            fontSize={15}
            fill="currentColor"
            style={{ opacity: a >= 3 ? 0.55 : 0, transition: `opacity 0.6s ${ease} ${0.3 + i * 0.04}s` }}
          >
            {s.label}
          </text>
        ))}

        <g style={{ opacity: a >= 4 ? 1 : 0, transition: `opacity 0.6s ${ease} 0.15s` }}>
          <text x={LABEL_X} y={DIAMOND_Y + 5} fontSize={15} fill="var(--cyan)">
            Combined
          </text>
          <polygon
            points={`${xOf(d.effect - d.half)},${DIAMOND_Y} ${xOf(d.effect)},${DIAMOND_Y - 13} ${xOf(d.effect + d.half)},${DIAMOND_Y} ${xOf(d.effect)},${DIAMOND_Y + 13}`}
            fill="var(--cyan)"
            style={{
              transformOrigin: `${xOf(d.effect)}px ${DIAMOND_Y}px`,
              transform: a >= 4 ? "scale(1)" : "scale(0.2)",
              transition: `transform 0.8s ${ease} 0.2s`,
            }}
          />
        </g>

        {/* Step one: the question, before any data exists. */}
        <text
          x={690}
          y={270}
          textAnchor="middle"
          fontSize={26}
          fill="currentColor"
          style={{ opacity: a === 0 ? 0.9 : 0, transition: `opacity 0.5s ${ease}` }}
        >
          Does this treatment work?
        </text>
      </g>
    </svg>
  );
}

export function Method() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="method" aria-labelledby="method-title" className="bg-paper pt-20 md:pt-28">
      <div className="container-x grid gap-y-8 md:grid-cols-[3fr_5fr]">
        <h2 id="method-title" className="title-l md:col-span-2 md:max-w-[26ch]">
          How a cohort turns scattered studies into one paper.
        </h2>
      </div>

      <div className="container-x mt-14 grid gap-x-12 md:mt-20 md:grid-cols-[5fr_4fr]">
        {/* Sticky figure: one subject, carried through every step. */}
        <div className="sticky top-20 z-10 md:top-24 md:h-[calc(100svh-8rem)] md:self-start">
          <figure className="grain relative overflow-hidden rounded-[1.75rem] bg-night p-4 sm:p-6 md:h-full">
            <div className="aspect-[620/560] max-h-[38svh] w-full md:max-h-none md:h-[calc(100%-2.5rem)] md:aspect-auto">
              <Plot a={active} />
            </div>
            <figcaption className="mt-2 flex justify-between gap-4 text-sm text-on-night/55">
              <span aria-live="polite">{steps[active].title}</span>
              <span className="text-on-night/35">Illustrative</span>
            </figcaption>
          </figure>
        </div>

        <ol className="relative mt-6 md:mt-0">
          {steps.map((s, i) => (
            <li
              key={s.title}
              ref={(el) => {
                refs.current[i] = el;
              }}
              data-i={i}
              className={`flex min-h-[40svh] flex-col justify-center border-t hairline py-10 transition-opacity duration-500 md:min-h-[46svh] ${
                active === i ? "opacity-100" : "opacity-35"
              }`}
            >
              <h3 className="title-m">{s.title}</h3>
              <p className="lede mt-4 max-w-[38ch] text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
