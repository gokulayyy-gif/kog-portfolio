import { projects } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/ui/ProjectCard";

/** SELECTED WORK: staggered two-column grid of project cards. */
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
        <ul className="grid gap-x-10 gap-y-20 md:grid-cols-2">
          {projects.map((p, i) => (
            // Every second card is pushed down for an editorial, staggered rhythm
            <li key={p.slug} className={i % 2 === 1 ? "md:mt-32" : ""}>
              <Reveal>
                <ProjectCard project={p} index={i} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
