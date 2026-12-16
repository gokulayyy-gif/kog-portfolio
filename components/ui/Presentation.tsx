"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Project } from "@/content/site";

type Slide = Project["slides"][number];

/**
 * PRESENTATION (case study pages)
 * Behance-style: every slide shown full width, one after another, revealing
 * as you scroll. "View as slideshow" (or clicking any slide) opens a
 * full-screen viewer with arrow keys, swipe and a progress bar.
 */
export function Presentation({ slides, title }: { slides: Slide[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null);

  if (slides.length === 0) return null;

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <p className="label text-muted">{slides.length} slides</p>
        <button
          type="button"
          onClick={() => setOpen(0)}
          className="tap group inline-flex items-center gap-3 rounded-full border border-ink px-5 py-3 text-sm font-medium hover:bg-ink hover:text-bg"
        >
          <svg aria-hidden viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6">
            <rect x="2.5" y="4" width="15" height="10" rx="1.5" />
            <path d="M7 17h6" />
          </svg>
          View as slideshow
        </button>
      </div>

      <ol className="space-y-6 md:space-y-10">
        {slides.map((s, i) => (
          <li key={s.src + i}>
            <figure>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Open slide ${i + 1} full screen: ${s.caption ?? s.alt}`}
                className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl bg-surface md:rounded-3xl"
              >
                <SlideMedia slide={s} sizes="(min-width: 1440px) 1340px, 100vw" className="w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.015]" />
              </button>
              {s.caption && (
                <figcaption className="label mt-3 flex gap-3 text-muted">
                  <span className="text-accent">{String(i + 1).padStart(2, "0")}</span>
                  {s.caption}
                </figcaption>
              )}
            </figure>
          </li>
        ))}
      </ol>

      {open !== null && <Slideshow slides={slides} start={open} title={title} onClose={() => setOpen(null)} />}
    </>
  );
}

function SlideMedia({ slide, sizes, className = "" }: { slide: Slide; sizes: string; className?: string }) {
  if (slide.type === "video") {
    return (
      <video src={slide.src} autoPlay muted loop playsInline preload="metadata" aria-label={slide.alt} className={className} />
    );
  }
  return <Image src={slide.src} alt={slide.alt} width={3200} height={2000} quality={90} sizes={sizes} className={className} />;
}

/** Full-screen slideshow viewer */
function Slideshow({
  slides,
  start,
  title,
  onClose,
}: {
  slides: Slide[];
  start: number;
  title: string;
  onClose: () => void;
}) {
  const [i, setI] = useState(start);
  const [dir, setDir] = useState(1);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);

  const go = useCallback(
    (d: number) => {
      setDir(d);
      setI((v) => (v + d + slides.length) % slides.length);
    },
    [slides.length],
  );

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prevFocus?.focus();
    };
  }, [go, onClose]);

  const s = slides[i];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} slideshow`}
      className="fixed inset-0 z-[100] flex flex-col bg-[#0b0b0b] text-[#f3f3f1]"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-5 py-4 md:px-8">
        <p className="label opacity-70">
          {title} <span className="text-[#ff3b2f]">/</span> {String(i + 1).padStart(2, "0")} — {String(slides.length).padStart(2, "0")}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close slideshow"
          className="tap grid size-11 place-items-center rounded-full border border-white/20 hover:border-white"
        >
          <svg aria-hidden viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="m5 5 10 10M15 5 5 15" />
          </svg>
        </button>
      </div>

      {/* Progress bar */}
      <div className="mx-5 h-px bg-white/15 md:mx-8">
        <div
          className="h-px bg-[#ff3b2f] transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ width: `${((i + 1) / slides.length) * 100}%` }}
        />
      </div>

      {/* Slide */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden p-4 md:p-10">
        <div key={i} className="slide-in max-h-full w-full max-w-6xl" style={{ ["--dir" as string]: dir }}>
          <SlideMedia slide={s} sizes="100vw" className="mx-auto max-h-[75vh] w-auto rounded-xl object-contain" />
          {s.caption && <p className="label mt-4 text-center opacity-70">{s.caption}</p>}
        </div>

        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous slide"
              className="tap absolute left-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 backdrop-blur hover:bg-[#ff3b2f] md:left-8"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next slide"
              className="tap absolute right-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 backdrop-blur hover:bg-[#ff3b2f] md:right-8"
            >
              →
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      <div className="flex justify-center gap-2 overflow-x-auto px-5 pb-5">
        {slides.map((t, n) => (
          <button
            key={t.src + n}
            type="button"
            onClick={() => {
              setDir(n > i ? 1 : -1);
              setI(n);
            }}
            aria-label={`Go to slide ${n + 1}`}
            aria-current={n === i}
            className={`tap h-12 w-20 shrink-0 overflow-hidden rounded-md border transition-opacity ${
              n === i ? "border-[#ff3b2f] opacity-100" : "border-transparent opacity-40 hover:opacity-80"
            }`}
          >
            {t.type === "video" ? (
              <span className="grid size-full place-items-center bg-white/10 text-xs">▶</span>
            ) : (
              <Image src={t.src} alt="" width={160} height={100} className="size-full object-cover" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
