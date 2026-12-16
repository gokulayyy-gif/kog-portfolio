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
          intro="A selection of websites I've designed and built for learning centres, restaurants, stores, clinics, salons, gyms and real estate."
        />
        <WorkGrid limit={4} />
      </div>
    </section>
  );
}
