"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { ThemeToggle } from "./ThemeToggle";
import { GlideNav } from "./GlideNav";
import { Arrow } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";

// Loaded on demand the first time the menu opens (keeps first load light)
const MobileMenu = dynamic(() => import("./MobileMenu"), { ssr: false });

/** Fixed top bar: logo, navigation, theme toggle and "Hire me" button. */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menuLoaded, setMenuLoaded] = useState(false);
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll and close on Escape while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const toggleMenu = () => {
    // Origin-aware: the menu grows out of the button's exact position
    const r = menuBtn.current?.getBoundingClientRect();
    if (r) setOrigin({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
    setMenuLoaded(true);
    setOpen((v) => !v);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled && !open ? "border-b border-line bg-bg/80 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      {menuLoaded && <MobileMenu open={open} origin={origin} onClose={() => setOpen(false)} />}

      <div className="container-x relative flex h-16 items-center justify-between md:h-20">
        <Link
          href="/"
          className="relative z-10 font-display text-2xl font-extrabold tracking-[-0.06em]"
          aria-label={`${site.brand}. Home`}
          onClick={() => setOpen(false)}
        >
          {site.brand}
          <span className="text-accent">.</span>
        </Link>

        <GlideNav />

        <div className="relative z-10 flex items-center gap-3">
          <ThemeToggle />
          <Magnetic className="hidden sm:inline-block">
            <Link
              href="/#contact"
              className="tap group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bg hover:bg-accent hover:text-accent-ink"
            >
              Hire me <Arrow />
            </Link>
          </Magnetic>
          <button
            ref={menuBtn}
            type="button"
            className="tap grid size-10 place-items-center rounded-full border border-line bg-bg lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={toggleMenu}
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 h-px w-4 bg-current transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 h-px w-4 bg-current transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`}
              />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
