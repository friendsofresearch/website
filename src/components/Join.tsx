import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import site from "@/data/site.json";
import { Reveal } from "@/components/motion/Reveal";

// The close returns to the hero's subject: the diamond, the one answer a team arrives at.
export function Join() {
  return (
    <section id="join" aria-labelledby="join-title" className="grain relative isolate overflow-hidden bg-night text-on-night">
      <div aria-hidden className="absolute inset-0 -z-10">
        <Image src="/research/microtubules.jpg" alt="" fill sizes="100vw" className="scale-110 object-cover opacity-30 blur-2xl" />
        <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_75%_60%,transparent_0%,var(--night)_80%)]" />
      </div>

      <div className="container-x grid min-h-[64svh] items-end gap-y-10 py-20 md:grid-cols-[3fr_5fr] md:py-28">
        <svg aria-hidden viewBox="0 0 200 120" className="w-40 self-start text-cyan md:w-56 md:justify-self-end md:pr-[clamp(1rem,2.4vw,2.5rem)]">
          <line x1="0" x2="200" y1="60" y2="60" stroke="currentColor" strokeOpacity="0.35" strokeDasharray="3 5" />
          <polygon points="40,60 100,18 160,60 100,102" fill="currentColor" />
        </svg>

        <Reveal className="md:pl-[clamp(1rem,2.4vw,2.5rem)]">
          <h2 id="join-title" className="title-xl">
            Start with
            <br />
            one question.
          </h2>
          <p className="lede mt-8 max-w-[44ch] text-on-night/75">
            Join the WhatsApp community for session links, opportunity updates and a room full of people asking the same
            questions you are.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href={site.links.whatsapp} target="_blank" rel="noopener noreferrer" className="ts-button is-paper">
              Join the community <ArrowUpRight aria-hidden className="size-4" />
            </a>
            <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1 text-lg">
              Follow on LinkedIn <ArrowUpRight aria-hidden className="size-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
