import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import site from "@/data/site.json";
import data from "@/data/icmr-sts.json";
import { StsDirectory } from "@/components/StsDirectory";

export const metadata: Metadata = {
  title: "ICMR STS Selected Topics",
  description:
    "Research topics selected for the ICMR Short Term Studentship, 2023 to 2025, compiled from public college lists. Search by topic, department or college.",
};

const colleges = new Set(data.map((d) => d.college)).size;
const years = [...new Set(data.map((d) => d.year))].sort();

export default function IcmrStsPage() {
  const facts = [
    { value: data.length, label: "selected projects" },
    { value: colleges, label: "medical colleges" },
    { value: `${years[0]}–${years.at(-1)}`, label: "STS cycles" },
  ];

  return (
    <div className="bg-paper pb-20 md:pb-28">
      <header className="container-x grid gap-y-6 pt-32 md:grid-cols-[3fr_5fr] md:pt-40">
        <h1 className="title-l rise">ICMR STS selected topics</h1>
        <div className="rise md:pl-[clamp(1rem,2.4vw,2.5rem)] md:pt-3" style={{ "--d": "0.08s" } as React.CSSProperties}>
          <p className="lede max-w-[48ch] text-muted">
            What kind of idea actually gets an ICMR Short Term Studentship? Browse topics that were selected, compiled
            from colleges&apos; public lists, and shape a stronger proposal of your own.
          </p>
          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col-reverse">
                <dt className="text-muted">{f.label}</dt>
                <dd className="text-[clamp(2.2rem,4vw,3.25rem)] font-medium leading-none tracking-[-0.03em]">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <section aria-label="Topic directory" className="container-x mt-12 md:mt-16">
        <StsDirectory />
        <p className="mt-6 max-w-[70ch] text-sm text-muted">
          Topics are short overviews written by us, not the colleges&apos; original project titles. No student or guide
          details are included. Every entry links to the public page it came from (accessed 20 October 2026). Always
          check the source.
        </p>
      </section>

      <section aria-labelledby="share" className="container-x mt-16 grid gap-10 border-t hairline pt-10 md:grid-cols-[3fr_5fr]">
        <h2 id="share" className="title-m">Was your project selected?</h2>
        <div className="md:pl-[clamp(1rem,2.4vw,2.5rem)]">
          <p className="max-w-[56ch] text-lg text-muted">
            Send us a short, non-confidential overview of your topic and its department. It helps the next student see
            what a selected idea looks like.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-lg">
            <a href={site.links.whatsapp} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1">
              WhatsApp community <ArrowUpRight aria-hidden className="size-4" />
            </a>
            <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1">
              LinkedIn <ArrowUpRight aria-hidden className="size-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
