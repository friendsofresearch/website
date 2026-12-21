import { Reveal } from "@/components/motion/Reveal";

const audience = ["medical students in any year", "interns and residents", "graduates in public health or industry", "USMLE aspirants", "the just-curious"];

// Real listings from the MBBS Opportunities Database.
const listings = [
  "ICMR Short Term Studentship",
  "IAS-INSA-NASI SRFP",
  "CSIR-CCMB MedSRT",
  "CCMB Summer Training",
  "ICMR-NIN Hyderabad",
  "ICMR-NITVAR Pune",
  "Amgen Scholars Asia",
  "JNCASR SRFP",
  "TIFR Hyderabad VSRP",
  "inStem SuRF",
  "IISc MBBS Internship",
  "WCMSR 2027",
  "ISCOMS",
  "PHYSICON 2026",
  "INUGSC at UCL",
  "RGUHS UG Research Grants",
];

export function About() {
  return (
    <section id="about" className="bg-paper pt-20 md:pt-28">
      <div className="container-x grid gap-y-10 md:grid-cols-[3fr_5fr]">
        <Reveal>
          <h2 className="title-l">
            Curious,
            <br />
            but stuck?
          </h2>
        </Reveal>
        <Reveal delay={0.06} className="space-y-6 md:pl-[clamp(1rem,2.4vw,2.5rem)] md:pt-3">
          <p className="lede max-w-[46ch]">
            Central institutes have guides, opportunities and mentors. At a peripheral or newly opened college, you may
            have no senior who has published and nobody to ask where to begin.
          </p>
          <p className="lede max-w-[46ch] text-muted">
            We started Friends of Research because we were those students. Today it&apos;s open to anyone with a medical
            background, wherever they are: {audience.slice(0, -1).join(", ")} and {audience.at(-1)}.
          </p>
        </Reveal>
      </div>

      {/* Real listings, to show the breadth of the opportunities database. */}
      <div className="marquee mt-14 overflow-hidden border-y hairline py-7 md:mt-16 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <p className="sr-only">Some of the listings in the MBBS Opportunities Database: {listings.join(", ")}.</p>
        <div aria-hidden className="marquee-track flex w-max gap-12">
          {[...listings, ...listings].map((l, i) => (
            <span key={i} className="whitespace-nowrap text-2xl tracking-tight text-ink/75 sm:text-3xl">
              {l}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
