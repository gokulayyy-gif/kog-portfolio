import { reasons, site } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

/** WHY KOG.: numbered editorial list. Rows invert to black on hover. */
export function WhyKog() {
  return (
    <section aria-labelledby="why-title" className="section-y">
      <div className="container-x">
        <SectionHeading
          id="why-title"
          index="04"
          eyebrow="The difference"
          title={`Why ${site.brand}.`}
          intro="Agency quality without the agency runaround. Here's what you can count on."
        />
        <ol className="border-t border-line">
          {reasons.map((r, i) => (
            <li key={r.title}>
              <Reveal>
                <div className="group relative grid gap-3 overflow-hidden border-b border-line py-8 md:grid-cols-12 md:items-center md:gap-8 md:py-10">
                  {/* Fill that slides up on hover */}
                  <span aria-hidden className="absolute inset-0 -z-10 translate-y-full bg-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
                  <span className="label text-accent md:col-span-1 md:pl-4">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-display text-3xl font-bold tracking-[-0.04em] transition-colors duration-500 group-hover:text-bg md:col-span-6 md:text-5xl">
                    {r.title}
                  </h3>
                  <p className="text-muted transition-colors duration-500 group-hover:text-bg/70 md:col-span-5 md:pr-4">{r.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
