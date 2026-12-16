"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { projects } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/ui/ProjectCard";

/**
 * Project grid with two interactions:
 * - Search expand: the search icon grows into a field that filters projects.
 * - Velocity tilt: images lean slightly with how fast you scroll, then settle.
 */
export function WorkGrid() {
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const gridRef = useRef<HTMLUListElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter((p) =>
      [p.title, p.summary, p.category, ...p.tags].join(" ").toLowerCase().includes(q),
    );
  }, [query]);

  /* Velocity tilt: scroll speed → CSS variable --tilt (degrees), eased. */
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let lastY = window.scrollY;
    let lastT = performance.now();
    let target = 0;
    let current = 0;
    let raf = 0;
    let running = false;

    const tick = () => {
      current += (target - current) * 0.12;
      target *= 0.9; // settle back to flat
      grid.style.setProperty("--tilt", current.toFixed(3));
      if (Math.abs(current) > 0.01 || Math.abs(target) > 0.01) {
        raf = requestAnimationFrame(tick);
      } else {
        grid.style.setProperty("--tilt", "0");
        running = false;
      }
    };

    const onScroll = () => {
      const now = performance.now();
      const v = (window.scrollY - lastY) / Math.max(16, now - lastT); // px per ms
      lastY = window.scrollY;
      lastT = now;
      target = Math.max(-7, Math.min(7, v * 3));
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const openSearch = () => {
    setSearchOpen(true);
    requestAnimationFrame(() => inputRef.current?.focus());
  };
  const closeSearch = () => {
    if (!query) setSearchOpen(false);
  };

  return (
    <>
      {/* Search expand */}
      <div className="mb-12 flex items-center justify-between gap-4">
        <p className="label text-muted" aria-live="polite">
          {results.length} {results.length === 1 ? "project" : "projects"}
          {query && ` for “${query}”`}
        </p>
        <div
          className={`tap relative flex h-11 items-center overflow-hidden rounded-full border transition-[width,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            searchOpen ? "w-[min(18rem,60vw)] border-ink focus-within:ring-2 focus-within:ring-accent/40" : "w-11 border-line hover:border-ink"
          }`}
        >
          <button
            type="button"
            aria-label="Search projects"
            aria-expanded={searchOpen}
            onClick={searchOpen ? () => inputRef.current?.focus() : openSearch}
            className="grid size-11 shrink-0 place-items-center"
          >
            <svg aria-hidden viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.7">
              <circle cx="9" cy="9" r="6" />
              <path d="m13.5 13.5 4 4" />
            </svg>
          </button>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onBlur={closeSearch}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setQuery("");
                setSearchOpen(false);
              }
            }}
            tabIndex={searchOpen ? 0 : -1}
            placeholder="Search: e-commerce, booking…"
            aria-label="Search projects by name, type or technology"
            className={`h-full min-w-0 flex-1 bg-transparent pr-4 text-sm outline-none [&::-webkit-search-cancel-button]:hidden transition-opacity duration-300 placeholder:text-muted focus-visible:outline-none ${
              searchOpen ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          />
        </div>
      </div>

      <ul ref={gridRef} className="grid gap-x-10 gap-y-20 md:grid-cols-2">
        {results.map((p, i) => (
          // Every second card is pushed down for an editorial, staggered rhythm
          <li key={p.slug} className={i % 2 === 1 ? "md:mt-32" : ""}>
            <Reveal>
              <ProjectCard project={p} index={projects.indexOf(p)} />
            </Reveal>
          </li>
        ))}
      </ul>
      {results.length === 0 && (
        <p className="py-16 text-center text-lg text-muted">
          No projects match “{query}”.{" "}
          <button type="button" className="underline underline-offset-4 hover:text-accent" onClick={() => setQuery("")}>
            Clear search
          </button>
        </p>
      )}
    </>
  );
}
