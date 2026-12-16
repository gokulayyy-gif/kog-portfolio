import { site, skills } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";

/** ABOUT: monogram card (instead of a photo), bio, quick facts and tools. */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-y bg-surface">
      <div className="container-x">
        <SectionHeading id="about-title" index="03" eyebrow="About" title="Hi, I'm Gokul." />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Monogram card */}
          <Reveal className="lg:col-span-5">
            <div className="grain relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-3xl bg-ink p-8 text-bg">
              <div className="label flex justify-between opacity-70">
                <span>{site.brand} / Studio of one</span>
                <span>Freelance</span>
              </div>
              <div aria-hidden className="absolute -right-16 top-1/2 size-64 -translate-y-1/2 rounded-full bg-accent md:size-80" />
              <p
                aria-hidden
                className="relative font-display text-[clamp(6rem,16vw,12rem)] font-extrabold leading-[0.8] tracking-[-0.07em]"
              >
                K<br />O<br />G<span className="text-accent">.</span>
              </p>
              <div className="label relative flex justify-between opacity-70">
                <span>{site.location}</span>
                <span>{site.timezone}</span>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal className="space-y-5 text-lg leading-relaxed md:text-xl">
              {site.bio.map((p, i) => (
                <p key={i} className={i === 0 ? "font-display text-2xl font-semibold tracking-[-0.02em] md:text-3xl" : "text-muted"}>
                  {p}
                </p>
              ))}
            </Reveal>

            <Reveal delay={0.1}>
              <dl className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
                {site.stats.map((s) => (
                  <div key={s.label} className="flex flex-col bg-surface p-6">
                    <dt className="label order-2 mt-2 text-muted">{s.label}</dt>
                    <dd className="font-display text-5xl font-bold tracking-[-0.05em]">
                      {s.value}
                      <span className="text-accent">.</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.15} className="mt-12">
              <h3 className="label mb-5 text-muted">Tools I use</h3>
              <ul className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <li key={s}>
                    <Tag>{s}</Tag>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
