import { Plus } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

const faqs = [
  {
    q: "What's free and what's paid?",
    a: "The community, our online sessions, the opportunities database, the ICMR STS topic directory and every resource we publish are free. SRMA cohorts are paid, because a scientist mentor gives your team sustained, hands-on time. Cohorts run on our mentorship portal.",
  },
  {
    q: "How does an SRMA cohort work?",
    a: "A scientist mentor works with 5 to 10 students on one systematic review and meta-analysis. The mentor divides the work (search, screening, data extraction, analysis and writing) and every student is a named co-author on the manuscript. Publication still depends on the journal's peer review. Our first cohort, in Neurology, started in December 2026 with a scientist from the University of Oxford and is full, with 6 students.",
  },
  {
    q: "Do I need research experience to join?",
    a: "Not at all. Student, intern, resident or graduate, in India or anywhere else, you're welcome here. Most of us started with no senior to ask either.",
  },
  {
    q: "How do I become a volunteer?",
    a: "Apply through the volunteer programme. You'll pick the Creative or the Data & Outreach track, take on duties, get your work reviewed and earn credits towards a verifiable certificate.",
  },
  {
    q: "My ICMR STS project was selected. How can I help?",
    a: "Consider sharing a short, non-confidential overview of your project for the ICMR STS directory. It helps the next student see what a selected idea looks like. Message us on LinkedIn or in the WhatsApp community.",
  },
];

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-paper pb-20 pt-20 md:pb-28 md:pt-28">
      <div className="container-x grid gap-12 md:grid-cols-[3fr_5fr]">
        <Reveal>
          <h2 id="faq-title" className="title-l md:sticky md:top-28">
            Questions, answered.
          </h2>
        </Reveal>
        <Reveal delay={0.06} className="md:pl-[clamp(1rem,2.4vw,2.5rem)]">
          <div className="divide-y divide-ink/15 border-y border-ink/15">
            {faqs.map((f) => (
              <details key={f.q} className="group py-6 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl tracking-tight transition-colors hover:text-brand sm:text-2xl">
                  {f.q}
                  <Plus aria-hidden className="size-5 shrink-0 transition duration-300 group-open:rotate-45" />
                </summary>
                <p className="mt-4 max-w-[62ch] text-lg text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
