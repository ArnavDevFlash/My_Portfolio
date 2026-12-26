import { About } from "@/components/About";
import { Architecture } from "@/components/Architecture";
import { CaseStudies } from "@/components/CaseStudies";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Pillars } from "@/components/Pillars";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <About />
      <Pillars />
      <Architecture />
      <CaseStudies />
      <Projects />
      <Experience />
      <Skills />
      <Contact />
    </main>
  );
}
