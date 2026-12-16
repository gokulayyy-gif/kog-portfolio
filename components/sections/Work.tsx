import { SectionHeading } from "@/components/ui/SectionHeading";
import { WorkGrid } from "./WorkGrid";

/** SELECTED WORK: searchable, staggered two-column grid of project cards. */
export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="section-y">
      <div className="container-x">
        <SectionHeading
          id="work-title"
          index="01"
          eyebrow="Selected work"
          title="Websites that work hard."
          intro="A selection of my recent work, from full web apps to website design concepts. More case studies coming soon."
        />
        <WorkGrid limit={4} />
      </div>
    </section>
  );
}
