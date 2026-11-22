import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { About } from "@/components/About";
import { Manifesto } from "@/components/Manifesto";
import { Platform } from "@/components/Platform";
import { Cohorts } from "@/components/Cohorts";
import { Sessions } from "@/components/Sessions";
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
      <Platform />
      <Cohorts />
      <Sessions />
      <Team />
      <Faq />
      <Join />
    </>
  );
}
