import { services } from "@/content/site";

/**
 * Scrolling strip of services between the hero and the work section.
 * Clean editorial style: page background, black type, every second word in soft grey,
 * thin rules above and below, and small red dots as separators.
 */
export function Marquee() {
  const items = [...services.map((s) => s.title), "AI videos & reels"];
  const row = [...items, ...items];
  return (
    <div aria-hidden className="overflow-hidden border-y border-line bg-bg py-6 md:py-8">
      <div className="animate-marquee flex w-max">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {row.map((t, i) => (
              <span
                key={`${k}-${i}`}
                className="flex items-center font-display text-2xl font-semibold tracking-[-0.03em] text-ink md:text-4xl"
              >
                <span className={`px-6 md:px-10 ${i % 2 === 1 ? "text-muted/70" : ""}`}>{t}</span>
                <span className="size-2 rounded-full bg-accent md:size-2.5" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
