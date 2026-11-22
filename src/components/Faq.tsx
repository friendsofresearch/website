import { Plus } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

const faqs = [
  {
    q: "What is a FoR ID?",
    a: "One account for everything Friends of Research runs. With it you can open the ICMR STS topic repository and the MBBS opportunities database, and join the volunteer programme or an SRMA cohort without signing up again.",
  },
  {
    q: "What's free and what's paid?",
    a: "The community, our online sessions, the opportunities database, the ICMR STS repository and every resource we publish are free. SRMA cohorts are paid, because a scientist mentor gives your team sustained, hands-on time. Cohorts run on our mentorship portal.",
  },
  {
    q: "How does an SRMA cohort work?",
    a: "A scientist mentor works with 5 to 10 students on one systematic review and meta-analysis. The mentor divides the work (search, screening, data extraction, analysis and writing) and every student is a named co-author on the manuscript. Publication still depends on the journal's peer review. Our first cohort, in Neurology, starts in January 2027 with a scientist from the University of Oxford.",
  },
  {
    q: "Why do the databases need an account?",
    a: "They're free, but they're for members. A FoR ID keeps them a student community resource and helps us see what to build next.",
  },
  {
    q: "Do I need research experience to join?",
    a: "Not at all. First-year, intern, USMLE aspirant, research enthusiast or just curious, you're welcome here. Most of us started with no senior to ask either.",
  },
  {
    q: "How do I become a volunteer?",
    a: "Apply through the volunteer programme. You'll pick the Creative or the Data & Outreach track, take on duties, get your work reviewed and earn credits towards a verifiable certificate.",
  },
  {
    q: "My ICMR STS project was selected. How can I help?",
    a: "Consider sharing a short, non-confidential overview of your project for the repository. It helps the next student see what a selected idea looks like. Message us on LinkedIn or in the WhatsApp community.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="pt-28 md:pt-36">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
        <Reveal>
          <h2 className="display text-[2.6rem] leading-[1.04] sm:text-6xl lg:sticky lg:top-28">Questions, answered.</h2>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group py-6 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg font-bold text-fg transition-colors hover:text-brand-ink sm:text-xl">
                  {f.q}
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line transition duration-300 group-open:rotate-45 group-open:border-brand group-open:bg-brand group-open:text-white">
                    <Plus className="size-4" />
                  </span>
                </summary>
                <p className="mt-4 max-w-[62ch] text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
