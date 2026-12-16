import { Suspense } from "react";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Work } from "@/components/sections/Work";
import { Services } from "@/components/sections/Services";
import { About } from "@/components/sections/About";
import { WhyKog } from "@/components/sections/WhyKog";
import { Process } from "@/components/sections/Process";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";

/**
 * Home page: every section in order. Edit content in content/site.ts.
 * Each section sits in its own <Suspense> boundary so React can hydrate them
 * in small pieces (selective hydration), which keeps the page responsive.
 */
const sections = [Marquee, Work, Services, About, WhyKog, Process, Testimonials, Contact];

export default function Home() {
  return (
    <>
      <Hero />
      {sections.map((Section, i) => (
        <Suspense key={i}>
          <Section />
        </Suspense>
      ))}
    </>
  );
}
