import { Reveal } from "./Reveal";

type Props = {
  /** Section number, e.g. "02" */
  index: string;
  /** Small label above the title */
  eyebrow: string;
  /** Big title. The final full stop is drawn in red automatically. */
  title: string;
  intro?: string;
  /** Optional element on the right (e.g. a toggle) */
  aside?: React.ReactNode;
  id?: string;
};

/**
 * Editorial section header: giant outlined number, mono label and a bold
 * title that ends in the signature red full stop.
 */
export function SectionHeading({ index, eyebrow, title, intro, aside, id }: Props) {
  return (
    <div className="relative mb-14 grid gap-8 md:mb-20 md:grid-cols-12 md:items-end">
      <span
        aria-hidden
        className="text-outline pointer-events-none absolute -top-10 right-0 font-display text-[clamp(6rem,18vw,15rem)] font-extrabold leading-none select-none md:-top-20"
      >
        {index}
      </span>
      <Reveal className="relative md:col-span-8">
        <p className="label mb-5 flex items-center gap-3 text-muted">
          <span className="text-accent">{index}</span>
          <span className="h-px w-8 bg-line" />
          {eyebrow}
        </p>
        <h2
          id={id}
          className="font-display text-[clamp(2.6rem,7vw,6rem)] font-bold leading-[0.92] tracking-[-0.04em]"
        >
          <RedStop text={title} />
        </h2>
        {intro && <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{intro}</p>}
      </Reveal>
      {aside && <div className="relative md:col-span-4 md:justify-self-end">{aside}</div>}
    </div>
  );
}

/** Renders text with a trailing "." in the accent colour */
export function RedStop({ text }: { text: string }) {
  if (!text.endsWith(".")) return <>{text}</>;
  return (
    <>
      {text.slice(0, -1)}
      <span className="text-accent">.</span>
    </>
  );
}
