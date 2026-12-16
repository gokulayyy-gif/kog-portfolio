"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/content/site";
import { Arrow } from "@/components/ui/Button";

/**
 * LIST VIEW: big project names in rows. On desktop, a preview of the hovered
 * project floats next to the cursor (it trails slightly behind for a smooth,
 * weighted feel). On phones each row shows a small thumbnail instead.
 */
export function ProjectList({ items, indexOf }: { items: Project[]; indexOf: (p: Project) => number }) {
  const [active, setActive] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  // Smoothly move the floating preview toward the cursor
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const loop = () => {
      const p = pos.current;
      p.x += (p.tx - p.x) * 0.15;
      p.y += (p.ty - p.y) * 0.15;
      const el = previewRef.current;
      if (el) {
        const vx = (p.tx - p.x) * 0.04; // lean in the direction of travel
        el.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -50%) rotate(${Math.max(-8, Math.min(8, vx))}deg)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const onMove = (e: React.PointerEvent) => {
    pos.current.tx = e.clientX;
    pos.current.ty = e.clientY;
  };

  return (
    <div onPointerMove={onMove} onPointerLeave={() => setActive(null)}>
      <ul className="border-t border-line">
        {items.map((p, i) => (
          <li key={p.slug}>
            <Link
              href={`/work/${p.slug}`}
              onPointerEnter={(e) => {
                if (active === null) {
                  // jump straight to the cursor on first hover
                  pos.current = { x: e.clientX, y: e.clientY, tx: e.clientX, ty: e.clientY };
                }
                setActive(i);
              }}
              onFocus={() => setActive(null)}
              className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 border-b border-line py-6 transition-colors md:grid-cols-12 md:py-8"
            >
              <span className="label text-accent md:col-span-1">{String(indexOf(p) + 1).padStart(2, "0")}</span>
              <span className="flex min-w-0 items-center gap-4 md:col-span-7">
                <Image
                  src={p.images.cover}
                  alt=""
                  width={160}
                  height={100}
                  className="w-20 shrink-0 rounded-lg md:hidden"
                />
                <span
                  className={`font-display text-2xl font-bold tracking-[-0.04em] transition-[transform,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:text-4xl md:text-6xl md:group-hover:translate-x-4 ${
                    active !== null && active !== i ? "md:text-muted/40" : ""
                  }`}
                >
                  {p.title}
                </span>
              </span>
              <span className="label hidden text-muted md:col-span-2 md:block">{p.category}</span>
              <span className="label flex items-center justify-end gap-3 text-muted md:col-span-2">
                <span className="hidden sm:inline">{p.year}</span>
                <span className="grid size-10 place-items-center rounded-full border border-line transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
                  <Arrow />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* Floating preview (desktop only) */}
      <div
        ref={previewRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-40 hidden w-[340px] md:block"
      >
        <div
          className={`overflow-hidden rounded-2xl shadow-2xl transition-[opacity,scale] duration-300 ${
            active === null ? "scale-75 opacity-0" : "scale-100 opacity-100"
          }`}
        >
          {items.map((p, i) => (
            <Image
              key={p.slug}
              src={p.images.cover}
              alt=""
              width={680}
              height={425}
              sizes="340px"
              className={`w-full ${active === i ? "block" : "hidden"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
