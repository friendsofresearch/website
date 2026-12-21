import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { About } from "@/components/About";
import { Manifesto } from "@/components/Manifesto";
import { Method } from "@/components/Method";
import { Cohorts } from "@/components/Cohorts";
import { Sessions } from "@/components/Sessions";
import { Platform } from "@/components/Platform";
import { Team } from "@/components/Team";
import { Faq } from "@/components/Faq";
import { Join } from "@/components/Join";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Manifesto />
      <Method />
      <Cohorts />
      <Sessions />
      <Platform />
      <Team />
      <Faq />
      <Join />
    </>
  );
}
