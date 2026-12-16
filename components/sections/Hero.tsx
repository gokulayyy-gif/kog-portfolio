"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import character from "@/public/images/kog-character.png";

/**
 * HERO
 * Editorial layout: giant name with a red full stop, the KOG character
 * standing in front of a solid disc, outlined background type that drifts
 * on scroll, and small print-style notes around the edges.
 *
 * Intro animations are CSS (fast, no JS needed). Motion adds the scroll
 * parallax and a subtle follow-the-cursor tilt on desktop.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);

  /*
   * Parallax without an animation library (keeps the page fast):
   * we write scroll progress (--p) and pointer position (--mx, --my) as CSS
   * variables, and CSS transforms read them. Skipped for reduced motion.
   */
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const p = Math.min(1, Math.max(0, window.scrollY / el.offsetHeight));
        el.style.setProperty("--p", p.toFixed(4));
      });
    };
    const onMove = (e: PointerEvent) => {
      el.style.setProperty("--mx", (e.clientX / window.innerWidth - 0.5).toFixed(3));
      el.style.setProperty("--my", (e.clientY / window.innerHeight - 0.5).toFixed(3));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    if (window.matchMedia("(pointer: fine)").matches) {
      window.addEventListener("pointermove", onMove, { passive: true });
    }
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  const letters = site.name.split("");

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="grain relative isolate overflow-hidden pt-24 md:pt-28 lg:min-h-[max(100dvh,760px)]"
    >
      {/* Giant outlined background word, drifts left on scroll */}
      <p
        aria-hidden
        className="[transform:translateX(calc(var(--p,0)*-22%))] text-outline pointer-events-none absolute left-0 top-[42%] -z-10 whitespace-nowrap font-display text-[clamp(9rem,30vw,30rem)] font-extrabold leading-none tracking-[-0.06em] select-none lg:top-[30%]"
      >
        DEVELOPER DEVELOPER
      </p>

      <div className="container-x relative grid gap-10 lg:min-h-[calc(max(100dvh,760px)-7rem)] lg:grid-cols-12">
        {/* ---------- Left: text ---------- */}
        <div className="relative z-10 flex flex-col justify-center pb-4 lg:col-span-7 lg:pb-24">
          <div className="anim-fade-up label mb-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-muted" style={{ animationDelay: "0.1s" }}>
            {site.available && (
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-bg/60 px-3 py-1.5 text-ink backdrop-blur">
                <span className="animate-pulse-dot size-2 rounded-full bg-accent" />
                {site.availabilityText}
              </span>
            )}
            <span>{site.role}</span>
          </div>

          <h1 id="hero-title" className="font-display font-extrabold leading-[0.82] tracking-[-0.065em]">
            <span className="sr-only">
              {site.name}, {site.role}. {site.headline}
            </span>
            <span aria-hidden className="flex text-[clamp(5.5rem,19vw,15.5rem)]">
              {letters.map((l, i) => (
                <span key={i} className="inline-block overflow-hidden pb-[0.06em]">
                  <span className="anim-rise inline-block" style={{ animationDelay: `${0.15 + i * 0.07}s` }}>
                    {l}
                  </span>
                </span>
              ))}
              <span className="inline-block overflow-hidden pb-[0.06em]">
                <span
                  className="anim-rise inline-block text-accent"
                  style={{ animationDelay: `${0.15 + letters.length * 0.07}s` }}
                >
                  .
                </span>
              </span>
            </span>
          </h1>

          <div className="anim-draw-line mt-8 h-px w-full max-w-xl bg-line" style={{ animationDelay: "0.6s" }} />

          <p
            aria-hidden
            className="anim-fade-up mt-8 max-w-xl font-display text-[clamp(1.5rem,2.6vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.03em]"
            style={{ animationDelay: "0.7s" }}
          >
            {site.headline}
          </p>
          <p className="anim-fade-up mt-5 max-w-md leading-relaxed text-muted" style={{ animationDelay: "0.8s" }}>
            {site.valueStatement}
          </p>

          <div className="anim-fade-up mt-10 flex flex-wrap gap-3" style={{ animationDelay: "0.9s" }}>
            <Button href="/#work">View my work</Button>
            <Button href="/#contact" variant="ghost">
              Hire me
            </Button>
          </div>
        </div>

        {/* ---------- Right: character ---------- */}
        <div className="relative -mx-5 h-[min(130vw,620px)] sm:mx-0 lg:col-span-5 lg:h-auto">
          {/* Solid disc behind the character */}
          <div
            aria-hidden
            className="parallax-disc absolute left-1/2 top-[8%] -z-10 aspect-square w-[78%] -translate-x-1/2 lg:top-[14%] lg:w-[92%]"
          >
            <div className="anim-scale-in size-full rounded-full bg-ink" style={{ animationDelay: "0.2s" }} />
          </div>

          {/* Thin red orbit ring */}
          <div
            aria-hidden
            className="anim-scale-in absolute left-1/2 top-[3%] -z-10 aspect-square w-[92%] -translate-x-1/2 rounded-full border border-accent/60 lg:top-[9%] lg:w-[108%]"
            style={{ animationDelay: "0.35s" }}
          />

          <div className="parallax-char absolute inset-x-0 bottom-0 top-0">
            <div className="anim-slide-up relative size-full">
              <Image
                src={character}
                alt={`${site.brand} character illustration: a figure in a red suit`}
                preload
                fetchPriority="high"
                placeholder="blur"
                sizes="(min-width: 1024px) 38vw, 90vw"
                className="absolute bottom-0 left-1/2 h-[96%] w-auto max-w-none -translate-x-[44%] object-contain object-bottom drop-shadow-[0_30px_40px_rgba(0,0,0,0.25)]"
              />
            </div>
          </div>

          {/* Print-style side notes */}
          <p className="anim-fade-up label absolute bottom-[6%] left-5 hidden sm:block max-w-[9rem] leading-relaxed text-muted sm:left-0 lg:-left-6" style={{ animationDelay: "1s" }}>
            <span className="text-accent">( 001 )</span>
            <br />
            Design · Build · Launch
          </p>
        </div>
        {/* Scroll cue (aligned with the text column) */}
        <div aria-hidden className="label absolute bottom-8 left-[clamp(1.25rem,4vw,3.5rem)] hidden items-center gap-3 text-muted lg:flex">
          <span className="relative h-10 w-px overflow-hidden bg-line">
            <span className="anim-scroll-cue absolute inset-0 bg-accent" />
          </span>
          Scroll
        </div>
      </div>

      {/* Vertical location text on the right edge */}
      <p
        aria-hidden
        className="label absolute right-3 top-1/2 hidden -translate-y-1/2 rotate-180 text-muted [writing-mode:vertical-rl] xl:block"
      >
        {site.location} — Working worldwide — {site.timezone}
      </p>

    </section>
  );
}
