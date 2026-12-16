import { testimonials } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";

/**
 * TESTIMONIALS: client quotes. Samples are clearly labelled as placeholders
 * until real quotes are added in content/site.ts.
 */
export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-title" className="section-y">
      <div className="container-x">
        <SectionHeading id="testimonials-title" index="06" eyebrow="Kind words" title="What clients say." />
        <ul className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <li key={i}>
              <Reveal delay={i * 0.08} className="h-full">
                <figure
                  className={`flex h-full flex-col rounded-3xl border p-8 ${
                    t.isPlaceholder ? "border-dashed border-line" : "border-line bg-surface"
                  }`}
                >
                  <div className="mb-8 flex items-start justify-between">
                    <span aria-hidden className="font-display text-7xl font-extrabold leading-[0.6] text-accent">
                      “
                    </span>
                    {t.isPlaceholder && <PlaceholderBadge />}
                  </div>
                  <blockquote className={`text-lg leading-relaxed ${t.isPlaceholder ? "text-muted" : ""}`}>{t.quote}</blockquote>
                  <figcaption className="mt-auto pt-8">
                    <p className="font-display text-lg font-semibold">{t.name}</p>
                    <p className="label mt-1 text-muted">{t.role}</p>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
