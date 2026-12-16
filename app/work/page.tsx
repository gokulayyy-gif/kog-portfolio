import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WorkGrid } from "@/components/sections/WorkGrid";

export const metadata: Metadata = {
  title: "All work",
  description: "Websites, web apps and design case studies by Gokul (KOG), a web designer and developer in Kerala, India.",
  alternates: { canonical: "/work" },
};

/** ALL WORK page: every project with filters, search and grid/list views. */
export default function WorkPage() {
  return (
    <section className="pt-32 pb-24 md:pt-40">
      <div className="container-x">
        <SectionHeading
          index="01"
          eyebrow="All work"
          title="Everything I've built."
          intro="Filter by type, search by name or technology, and switch between grid and list. Open any project to see the full design presentation."
        />
        <WorkGrid showFilters />
      </div>
    </section>
  );
}
