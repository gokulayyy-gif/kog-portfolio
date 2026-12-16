import { processSteps } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

/** PROCESS: Discuss → Design → Build → Launch, joined by a timeline. */
export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="section-y bg-ink text-bg">
      <div className="container-x">
        <div className="[--line:color-mix(in_srgb,var(--bg)_18%,transparent)] [--muted:color-mix(in_srgb,var(--bg)_65%,transparent)]">
          <SectionHeading
            id="process-title"
            index="05"
            eyebrow="Process"
            title="Simple. Four steps."
            intro="No jargon, no endless meetings. You always know what's happening and what comes next."
          />
          <ol className="relative grid gap-12 md:grid-cols-4 md:gap-8">
            {/* Timeline line (desktop) */}
            <span aria-hidden className="absolute left-0 right-0 top-[1.15rem] hidden h-px bg-line md:block" />
            {processSteps.map((s, i) => (
              <li key={s.title} className="relative">
                <Reveal delay={i * 0.12}>
                  <span className="relative z-10 grid size-10 place-items-center rounded-full border border-line bg-ink font-mono text-xs text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-8 font-display text-4xl font-bold tracking-[-0.04em]">
                    {s.title}
                    {i < processSteps.length - 1 ? <span className="text-muted"> →</span> : <span className="text-accent">.</span>}
                  </h3>
                  <p className="mt-4 leading-relaxed text-muted">{s.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
