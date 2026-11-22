import Link from "next/link";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { Reveal } from "@/components/motion/Reveal";

// Cinematic break: a real axon micrograph behind the line that sums up why FoR exists.
export function Manifesto() {
  return (
    <section aria-label="Why we started" className="pt-28 md:pt-36">
      <div className="container-x">
        <div className="relative isolate min-h-[34rem] overflow-hidden rounded-[2.25rem] bg-[#06080d] md:min-h-[40rem]">
          <ParallaxImage src="/research/axons.jpg" alt="" sizes="(min-width: 1280px) 1216px, 100vw" />
          {/* Legibility scrim: dark on the text side, image breathes on the right */}
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(100deg,rgba(6,8,13,0.94)_0%,rgba(6,8,13,0.78)_42%,rgba(6,8,13,0.15)_100%)]" />
          <div className="relative flex min-h-[34rem] flex-col justify-end p-8 sm:p-12 md:min-h-[40rem] md:p-16">
            <Reveal>
              <h2 className="max-w-3xl font-display text-[2.4rem] font-extrabold leading-[1.05] tracking-[-0.035em] text-white sm:text-6xl lg:text-7xl">
                Nobody handed us this path, so we started.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl text-lg text-white/75">
                Weak proposals, rejected applications, no senior to ask. We&apos;ve been through all of it. Now
                we&apos;re building what we wished we had, one step at a time.
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <Link href="/credits" className="mt-10 inline-block text-xs text-white/45 hover:text-white/80">
                Image: axons, by MikeRoscopy, CC BY 4.0
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
