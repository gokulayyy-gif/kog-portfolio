"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { projects } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Button } from "@/components/ui/Button";
import { ProjectList } from "./ProjectList";

type View = "grid" | "list";

/**
 * Interactive project showcase:
 * - Grid / List switch (List shows a preview that follows the cursor).
 * - Category filters (on the All work page).
 * - Search expand: the search icon grows into a field that filters projects.
 * - Velocity tilt: grid images lean slightly with scroll speed, then settle.
 *
 * `limit` shows only the first N projects plus a "View all work" button.
 */
export function WorkGrid({
  limit,
  showFilters = false,
}: {
  limit?: number;
  showFilters?: boolean;
}) {
  const [view, setView] = useState<View>("grid");
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const gridRef = useRef<HTMLUListElement>(null);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    [],
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = projects;
    if (category !== "All") list = list.filter((p) => p.category === category);
    if (q)
      list = list.filter((p) =>
        [p.title, p.summary, p.category, ...p.tags]
          .join(" ")
          .toLowerCase()
          .includes(q),
      );
    return limit && !q ? list.slice(0, limit) : list;
  }, [query, category, limit]);

  /* Velocity tilt: scroll speed → CSS variable --tilt (degrees), eased. */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    let lastY = window.scrollY;
    let lastT = performance.now();
    let target = 0;
    let current = 0;
    let raf = 0;
    let running = false;

    const tick = () => {
      current += (target - current) * 0.12;
      target *= 0.9; // settle back to flat
      gridRef.current?.style.setProperty("--tilt", current.toFixed(3));
      if (Math.abs(current) > 0.01 || Math.abs(target) > 0.01) {
        raf = requestAnimationFrame(tick);
      } else {
        gridRef.current?.style.setProperty("--tilt", "0");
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
      {/* Toolbar: count, filters, view switch, search */}
      <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
        <p className="label text-muted" aria-live="polite">
          {results.length} {results.length === 1 ? "project" : "projects"}
          {query && ` for “${query}”`}
        </p>
        <div className="flex items-center gap-3">
          <Segmented
            label="Layout"
            options={[
              { value: "grid", label: "Grid" },
              { value: "list", label: "List" },
            ]}
            value={view}
            onChange={(v) => setView(v as View)}
          />
          <div
            className={`tap relative flex h-11 items-center overflow-hidden rounded-full border transition-[width,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              searchOpen
                ? "w-[min(18rem,60vw)] border-ink focus-within:ring-2 focus-within:ring-accent/40"
                : "w-11 border-line hover:border-ink"
            }`}
          >
            <button
              type="button"
              aria-label="Search projects"
              aria-expanded={searchOpen}
              onClick={
                searchOpen ? () => inputRef.current?.focus() : openSearch
              }
              className="grid size-11 shrink-0 place-items-center"
            >
              <svg
                aria-hidden
                viewBox="0 0 20 20"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              >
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
      </div>

      {showFilters && (
        <div className="-mt-4 mb-12 overflow-x-auto pb-2">
          <Segmented
            label="Filter by category"
            options={categories.map((c) => ({ value: c, label: c }))}
            value={category}
            onChange={setCategory}
          />
        </div>
      )}

      {view === "list" ? (
        <ProjectList items={results} indexOf={(p) => projects.indexOf(p)} />
      ) : (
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
      )}
      {results.length === 0 && (
        <p className="py-16 text-center text-lg text-muted">
          No projects match “{query}”.{" "}
          <button
            type="button"
            className="underline underline-offset-4 hover:text-accent"
            onClick={() => setQuery("")}
          >
            Clear search
          </button>
        </p>
      )}
      {limit && !query && projects.length > limit && (
        <div className="mt-20 flex justify-center">
          <Button href="/work" variant="ghost">
            View all work ({projects.length})
          </Button>
        </div>
      )}
    </>
  );
}

/**
 * Segmented control with a gliding pill (used for Grid/List and filters).
 */
function Segmented({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pill, setPill] = useState({ left: 4, width: 0 });

  useEffect(() => {
    const i = options.findIndex((o) => o.value === value);
    const el = refs.current[i];
    if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth });
  }, [value, options]);

  return (
    <div
      role="group"
      aria-label={label}
      className="label relative inline-flex shrink-0 rounded-full border border-line p-1"
    >
      <span
        aria-hidden
        className="absolute inset-y-1 rounded-full bg-ink transition-[left,width] duration-500 ease-[cubic-bezier(0.34,1.3,0.64,1)]"
        style={{ left: pill.left, width: pill.width }}
      />
      {options.map((o, i) => (
        <button
          key={o.value}
          ref={(el) => {
            refs.current[i] = el;
          }}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={`tap relative z-10 whitespace-nowrap rounded-full px-4 py-2 transition-colors duration-500 ${
            value === o.value ? "text-bg" : "text-muted hover:text-ink"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
