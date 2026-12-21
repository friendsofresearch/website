"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import site from "@/data/site.json";
import {
  DIAMOND_Y,
  NULL_X,
  VIEW,
  pooled,
  rowY,
  scattered,
  studies,
  xOf,
  LABEL_X,
  SCALE,
} from "@/components/plot/studies";

// The seam rests where the title starts (the title column begins at 3/8 of the grid).
const REST = 37.5;

function Scattered() {
  return (
    <g>
      {scattered.map((p, i) => {
        const s = p.study;
        const len = s.half * SCALE * 2.4;
        const size = 6 + s.weight * 8;
        return (
          <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.angle})`} opacity={p.fade}>
            <line x1={-len / 2} x2={len / 2} y1={0} y2={0} stroke="currentColor" strokeWidth={1.4} />
            <rect x={-size / 2} y={-size / 2} width={size} height={size} fill="currentColor" />
          </g>
        );
      })}
    </g>
  );
}

function Pooled() {
  const d = pooled;
  const top = DIAMOND_Y - 13;
  const bot = DIAMOND_Y + 13;
  return (
    <g>
      <line x1={NULL_X} x2={NULL_X} y1={24} y2={DIAMOND_Y + 30} stroke="currentColor" strokeOpacity={0.35} strokeDasharray="3 5" />
      {studies.map((s, i) => {
        const y = rowY(i);
        const size = 7 + s.weight * 9;
        return (
          <g key={s.label}>
            <text x={LABEL_X} y={y + 5} fontSize={15} fill="currentColor" fillOpacity={0.55}>
              {s.label}
            </text>
            <line x1={xOf(s.effect - s.half)} x2={xOf(s.effect + s.half)} y1={y} y2={y} stroke="currentColor" strokeWidth={1.4} />
            <rect x={xOf(s.effect) - size / 2} y={y - size / 2} width={size} height={size} fill="var(--brand)" />
          </g>
        );
      })}
      <text x={LABEL_X} y={DIAMOND_Y + 5} fontSize={15} fill="var(--cyan)">
        Combined
      </text>
      <polygon
        points={`${xOf(d.effect - d.half)},${DIAMOND_Y} ${xOf(d.effect)},${top} ${xOf(d.effect + d.half)},${DIAMOND_Y} ${xOf(d.effect)},${bot}`}
        fill="var(--cyan)"
      />
    </g>
  );
}

export function Hero() {
  const [seam, setSeam] = useState(100);
  const touched = useRef(false);

  // Opening move: the seam sweeps in from the right, pooling the studies as it passes.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSeam(REST);
      return;
    }
    let raf = 0;
    const start = performance.now() + 450;
    const dur = 1700;
    const tick = (now: number) => {
      if (touched.current) return;
      const t = Math.min(1, Math.max(0, (now - start) / dur));
      const eased = 1 - Math.pow(1 - t, 4);
      setSeam(100 - (100 - REST) * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const clipL = `inset(0 ${100 - seam}% 0 0)`;
  const clipR = `inset(0 0 0 ${seam}%)`;

  return (
    <section aria-labelledby="hero-title" className="grain relative isolate overflow-hidden bg-night text-on-night">
      {/* Colour taken from the material: a cortical neuron micrograph, blurred to light. */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <Image
          src="/research/cortical-neurons.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="scale-125 object-cover opacity-40 blur-3xl saturate-[1.3]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_70%_10%,transparent_0%,var(--night)_75%)]" />
      </div>

      <div className="container-x grid gap-x-0 gap-y-6 pb-8 pt-28 md:grid-cols-[3fr_5fr] md:pb-10 md:pt-32">
        <h1
          id="hero-title"
          className="title-xl rise !text-[clamp(2.75rem,6.6vw,8rem)] md:col-start-2 md:pl-[clamp(1rem,2.4vw,2.5rem)] [&>span]:whitespace-nowrap"
        >
          <span>Many students.</span>
          <br />
          <span>One paper.</span>
        </h1>

        <div className="rise order-last flex flex-col justify-end gap-6 md:order-none md:col-start-1 md:row-start-2 md:items-end md:pr-[clamp(1rem,2.4vw,2.5rem)] md:text-right" style={{ "--d": "0.15s" } as React.CSSProperties}>
          <a href={site.links.whatsapp} target="_blank" rel="noopener noreferrer" className="ts-button is-paper self-start md:self-end">
            Join the community <ArrowUpRight aria-hidden className="size-4" />
          </a>
        </div>

        <p
          className="lede rise max-w-[40ch] text-on-night/80 md:col-start-2 md:row-start-2 md:pl-[clamp(1rem,2.4vw,2.5rem)]"
          style={{ "--d": "0.1s" } as React.CSSProperties}
        >
          Friends of Research is a free, student-run community that helps anyone with a medical background, anywhere in
          the world, start research. Open webinars, a database of opportunities, and mentored cohorts that write a
          paper together.
        </p>
      </div>

      {/* The seam: separate studies on the left, the same studies pooled on the right. */}
      <figure className="container-x pb-12 md:pb-16">
        <div className="relative select-none" style={{ aspectRatio: `${VIEW.w} / ${VIEW.h}` }}>
          <svg
            viewBox={`0 0 ${VIEW.w} ${VIEW.h}`}
            className="absolute inset-0 size-full text-on-night/70"
            style={{ clipPath: clipL }}
            aria-hidden
          >
            <Scattered />
          </svg>
          <svg
            viewBox={`0 0 ${VIEW.w} ${VIEW.h}`}
            className="absolute inset-0 size-full text-on-night"
            style={{ clipPath: clipR }}
            aria-hidden
          >
            <Pooled />
          </svg>

          {/* Seam line and handle */}
          <div aria-hidden className="pointer-events-none absolute inset-y-0" style={{ left: `${seam}%` }}>
            <div className="absolute inset-y-0 -left-px w-px bg-cyan/70" />
            <div className="absolute left-0 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 grid-flow-col place-items-center rounded-full border border-cyan/60 bg-night/80 text-cyan backdrop-blur">
              <span className="flex">
                <ChevronLeft className="size-3.5" />
                <ChevronRight className="size-3.5" />
              </span>
            </div>
          </div>

          <input
            type="range"
            min={0}
            max={100}
            step={0.5}
            value={seam}
            onChange={(e) => {
              touched.current = true;
              setSeam(Number(e.target.value));
            }}
            onPointerDown={() => (touched.current = true)}
            aria-label="Compare separate studies with the combined result"
            aria-valuetext={`${Math.round(100 - seam)}% of the studies combined`}
            className="seam-range absolute inset-0 size-full touch-pan-y focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
          />
        </div>

        <figcaption className="mt-5 grid gap-y-2 text-sm text-on-night/60 md:grid-cols-[3fr_5fr]">
          <span className="md:pr-[clamp(1rem,2.4vw,2.5rem)] md:text-right">Alone, each study is small and uncertain.</span>
          <span className="md:pl-[clamp(1rem,2.4vw,2.5rem)]">
            Combined in a meta-analysis, they give one clearer answer. Drag the line to compare.{" "}
            <span className="text-on-night/40">Illustrative data.</span>
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
