import type { CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, MousePointerClick } from "lucide-react";
import site from "@/data/site.json";
import { NeuronField } from "@/components/motion/NeuronField";

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100dvh] items-center overflow-hidden pt-16">
      {/* Interactive neural network, full-bleed. Faded behind the copy so text stays legible. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 [mask-image:linear-gradient(180deg,rgba(0,0,0,0.35)_0%,rgba(0,0,0,0.35)_40%,#000_85%)] lg:[mask-image:linear-gradient(90deg,rgba(0,0,0,0.22)_0%,rgba(0,0,0,0.45)_38%,#000_68%)]"
      >
        <NeuronField />
      </div>
      {/* Soft brand glow + fade into the next section */}
      <div aria-hidden className="pointer-events-none absolute -left-40 top-0 -z-10 size-[40rem] rounded-full bg-brand-soft opacity-60 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-bg" />

      <div className="container-x py-16">
        <div className="max-w-[58rem]">
          <p className="eyebrow rise">{site.tagline}</p>
          <h1 className="display rise mt-6 text-[2.9rem] leading-[1.0] sm:text-7xl xl:text-[4.75rem]" style={delay(0.08)}>
            Research is for every <span className="text-brand-ink">medical student.</span>
          </h1>
          <p className="rise mt-7 max-w-[34rem] text-lg text-muted sm:text-xl" style={delay(0.16)}>
            A student-run community bringing research culture to peripheral medical colleges of India.
          </p>
          <div className="rise mt-10 flex flex-wrap gap-3" style={delay(0.24)}>
            <a href={site.links.whatsapp} target="_blank" rel="noopener noreferrer" className="btn">
              Join the community <ArrowUpRight className="size-4" />
            </a>
            <a href="#platform" className="btn-quiet">
              Explore the platform <ArrowRight className="size-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Interaction hint, out of the text stack */}
      <p className="rise absolute bottom-6 right-4 flex items-center gap-2 text-xs font-semibold text-muted sm:right-8" style={delay(0.6)}>
        <MousePointerClick className="size-4 text-brand-ink" />
        <span className="hidden sm:inline">Move or click to fire the network</span>
        <span className="sm:hidden">Tap to fire the network</span>
      </p>
    </section>
  );
}
