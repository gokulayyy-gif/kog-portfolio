import { services } from "@/content/site";

/** Scrolling strip of services between the hero and the work section. */
export function Marquee() {
  const items = [...services.map((s) => s.title), "AI videos & reels"];
  const row = [...items, ...items];
  return (
    <div aria-hidden className="overflow-hidden border-y border-line bg-ink py-5 text-bg">
      <div className="animate-marquee flex w-max">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {row.map((t, i) => (
              <span key={`${k}-${i}`} className="flex items-center font-display text-2xl font-semibold tracking-[-0.03em] md:text-4xl">
                <span className="px-6 md:px-10">{t}</span>
                <span className="text-accent">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
