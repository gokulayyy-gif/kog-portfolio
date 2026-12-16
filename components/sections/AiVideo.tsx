import { aiVideo } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { PriceTag } from "@/components/ui/PriceTag";
import { Button } from "@/components/ui/Button";
import { RedStop } from "@/components/ui/SectionHeading";

/**
 * AI VIDEOS: a highlighted dark panel under Services for AI comedy videos,
 * reels and promos. Edit the text in content/site.ts → aiVideo.
 */
export function AiVideo() {
  return (
    <Reveal className="mt-6">
      <article className="grain relative grid gap-10 overflow-hidden rounded-3xl bg-ink p-8 text-bg md:p-12 lg:grid-cols-12 [--line:color-mix(in_srgb,var(--bg)_20%,transparent)] [--muted:color-mix(in_srgb,var(--bg)_65%,transparent)]">
        {/* "Play" disc */}
        <div aria-hidden className="absolute -right-14 -top-14 size-40 rounded-full bg-accent md:-right-24 md:-top-24 md:size-80" />
        <svg aria-hidden viewBox="0 0 24 24" className="absolute right-5 top-5 size-9 text-bg md:right-12 md:top-12 md:size-14" fill="currentColor">
          <path d="M8 5.5v13l10.5-6.5z" />
        </svg>

        <div className="relative pt-16 md:pt-0 lg:col-span-7">
          <p className="label mb-5 flex items-center gap-3 text-muted">
            <span className="text-accent">New</span>
            <span className="h-px w-8 bg-line" />
            Beyond websites
          </p>
          <h3 className="font-display text-[clamp(2.4rem,5.5vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.04em]">
            <RedStop text={aiVideo.title} />
          </h3>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{aiVideo.description}</p>
        </div>

        <div className="relative flex flex-col justify-end gap-8 lg:col-span-5">
          <ul className="flex flex-wrap gap-2">
            {aiVideo.includes.map((i) => (
              <li key={i} className="rounded-full border border-line px-3 py-1 font-mono text-[0.7rem] tracking-wide text-muted">
                {i}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="mb-3 inline-block rounded-full bg-accent px-3 py-1 font-mono text-[0.7rem] uppercase tracking-wide text-accent-ink">
                Launch offer
              </span>
              <PriceTag price={aiVideo.price} />
            </div>
            <div className="flex flex-wrap gap-3 [&_a]:bg-bg [&_a]:text-ink [&_a:hover]:bg-accent [&_a:hover]:text-accent-ink">
              {aiVideo.showreelUrl && (
                <Button href={aiVideo.showreelUrl} external>
                  Watch reels
                </Button>
              )}
              <Button href="/#contact">Order a video</Button>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
