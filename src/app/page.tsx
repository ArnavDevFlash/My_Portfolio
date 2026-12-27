import { About } from "@/components/About";
import { Architecture } from "@/components/Architecture";
import { CaseStudies } from "@/components/CaseStudies";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Pillars } from "@/components/Pillars";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";
import { Skills } from "@/components/Skills";
import { getJsonLd } from "@/lib/seo";

export default function Home() {
  return (
    <main id="main">
      <JsonLd data={getJsonLd()} />
      <Hero />
      <About />
      <Services />
      <Pillars />
      <Architecture />
      <CaseStudies />
      <Projects />
      <Experience />
      <Skills />
      <Faq />
      <Contact />
    </main>
  );
}
