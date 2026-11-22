import { Reveal } from "@/components/motion/Reveal";

const audience = ["First-year students", "Interns", "USMLE aspirants", "Research enthusiasts", "The just-curious"];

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
    <section id="about" className="pt-28 md:pt-36">
      <div className="container-x">
        <Reveal>
          <h2 className="display max-w-4xl text-[2.6rem] leading-[1.04] sm:text-6xl lg:text-7xl">
            Curious, but stuck? <span className="text-muted">We&apos;ve been there.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-10 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-6" delay={0.05}>
            <p className="font-display text-2xl font-bold leading-snug text-fg sm:text-[1.7rem]">
              Central institutes have guides, opportunities and mentorship. At a peripheral or newly opened college, you
              may have no senior who has published and no mentor to ask where to begin.
            </p>
          </Reveal>
          <Reveal className="space-y-5 text-[1.05rem] text-muted md:col-span-5 md:col-start-8" delay={0.12}>
            <p>
              That&apos;s the problem we&apos;re solving. Friends of Research is an open community, run by student
              volunteers across India, to democratise research culture.
            </p>
            <div className="pt-3">
              <p className="font-display text-sm font-bold text-fg">You&apos;re welcome here if you&apos;re</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {audience.map((a) => (
                  <li key={a} className="rounded-full border border-line bg-card px-3.5 py-1.5 text-sm font-semibold text-fg">
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>

      {/* The one marquee on the page: real listings, to show the breadth of the database. */}
      <div className="marquee mt-24 overflow-hidden border-y border-line py-6 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <p className="sr-only">Some of the listings in the MBBS Opportunities Database: {listings.join(", ")}.</p>
        <div aria-hidden className="marquee-track flex w-max gap-10">
          {[...listings, ...listings].map((l, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-xl font-bold text-fg/80 sm:text-2xl">
              {l}
              <span className="size-1.5 rounded-full bg-brand" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
