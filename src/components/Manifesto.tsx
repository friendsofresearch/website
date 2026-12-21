import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { ParallaxImage } from "@/components/motion/ParallaxImage";

// Full-bleed break: a real axon micrograph behind the line that says why FoR exists.
export function Manifesto() {
  return (
    <section aria-label="Why we started" className="grain relative isolate mt-20 min-h-[64svh] overflow-hidden bg-night text-on-night md:mt-28">
      <ParallaxImage src="/research/axons.jpg" alt="" sizes="100vw" />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,10,19,0.2)_0%,rgba(5,10,19,0.55)_45%,rgba(5,10,19,0.95)_100%)]" />
      <div className="container-x relative flex min-h-[64svh] flex-col justify-end pb-14 pt-40 md:pb-20">
        <Reveal>
          <h2 className="title-l max-w-[16ch]">Nobody handed us this path, so we started one.</h2>
        </Reveal>
        <Reveal delay={0.08} className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <p className="lede max-w-[44ch] text-on-night/75">
            Weak proposals, rejected applications, no senior to ask. We&apos;ve been through all of it. Now we&apos;re
            building what we wished we had.
          </p>
          <Link href="/credits" className="text-sm text-on-night/45 hover:text-on-night/80">
            Axons, by MikeRoscopy, CC BY 4.0
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
