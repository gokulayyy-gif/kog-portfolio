import { services } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { CurrencyToggle } from "@/components/ui/CurrencyToggle";
import { PriceTag } from "@/components/ui/PriceTag";
import { Button } from "@/components/ui/Button";
import { AiVideo } from "./AiVideo";

/** SERVICES: six cards with description, what's included and starting price. */
export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section-y">
      <div className="container-x">
        <SectionHeading
          id="services-title"
          index="02"
          eyebrow="Services"
          title="What I can build for you."
          intro="Clear starting prices, so you know where you stand. Every project gets a fixed quote before we begin."
          aside={<CurrencyToggle />}
        />

        <ul className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <li key={s.title} className="h-full">
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <article className="group relative flex h-full flex-col bg-bg p-7 transition-colors duration-500 hover:bg-surface md:p-9">
                  {/* Red line that grows on hover */}
                  <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
                  <div className="mb-10 flex items-start justify-between">
                    <span className="label text-accent">{String(i + 1).padStart(2, "0")}</span>
                    <span
                      aria-hidden
                      className="grid size-9 place-items-center rounded-full border border-line transition-all duration-500 group-hover:rotate-45 group-hover:border-ink"
                    >
                      ↗
                    </span>
                  </div>
                  <h3 className="font-display text-3xl font-bold tracking-[-0.04em]">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{s.description}</p>
                  <ul className="mt-6 space-y-2 text-sm">
                    {s.includes.map((inc) => (
                      <li key={inc} className="flex items-center gap-3">
                        <span aria-hidden className="h-px w-3 bg-accent" />
                        {inc}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-10">
                    <PriceTag price={s.price} />
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <AiVideo />

        <Reveal className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl bg-surface p-8 md:flex-row md:items-center md:p-10">
          <p className="max-w-xl font-display text-2xl font-semibold tracking-[-0.03em]">
            Need something custom? Tell me about it and I&apos;ll send a clear, fixed quote within 24 hours.
          </p>
          <Button href="/#contact">Get a quote</Button>
        </Reveal>
      </div>
    </section>
  );
}
