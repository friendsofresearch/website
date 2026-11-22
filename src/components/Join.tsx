import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import site from "@/data/site.json";
import { Reveal } from "@/components/motion/Reveal";

export function Join() {
  return (
    <section id="join" className="pt-28 md:pt-36">
      <div className="container-x">
        <Reveal className="relative isolate overflow-hidden rounded-[2.25rem] bg-[#0b6fce] px-6 py-20 text-white sm:px-14 md:py-28">
          {/* Microtubule micrograph screened into the brand blue, fading out behind the copy */}
          <div aria-hidden className="absolute inset-y-0 right-0 -z-10 w-full md:w-3/5">
            <Image src="/research/microtubules.jpg" alt="" fill sizes="(min-width: 768px) 60vw, 100vw" className="object-cover opacity-60 mix-blend-screen" />
          </div>
          <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#0b6fce_0%,#0b6fce_38%,rgba(11,111,206,0.55)_70%,rgba(11,111,206,0.2)_100%)]" />
          <div className="relative max-w-3xl">
            <h2 className="font-display text-[2.6rem] font-extrabold leading-[1.04] tracking-[-0.035em] sm:text-6xl lg:text-7xl">
              Built by students, for students.
            </h2>
            <p className="mt-6 max-w-xl text-lg text-white/85">
              Join the WhatsApp community for session links, opportunity updates and a room full of people asking the
              same questions you are.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={site.links.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-on-brand">
                Join the community <ArrowUpRight className="size-4" />
              </a>
              <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="btn-on-brand-ghost">
                Follow on LinkedIn <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
