"use client";

import Link from "next/link";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { nav, site } from "@/content/site";

type Props = { open: boolean; origin: { x: number; y: number }; onClose: () => void };

/**
 * Full-screen mobile menu, animated with Framer Motion (motion/react).
 * Origin-aware: a red wave, then the menu, grow as circles out of the menu
 * button you tapped, and shrink back into it when closed. Loaded only when first opened.
 */
export default function MobileMenu({ open, origin, onClose }: Props) {
  const at = `${origin.x}px ${origin.y}px`;
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {open && (
          // Red wave that leads the menu out of the button
          <motion.div
            key="wave"
            aria-hidden
            initial={{ clipPath: `circle(0px at ${at})` }}
            animate={{ clipPath: `circle(150vmax at ${at})` }}
            exit={{ clipPath: `circle(0px at ${at})`, transition: { duration: 0.6, delay: 0.1, ease: [0.76, 0, 0.24, 1] } }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 bg-accent lg:hidden"
          />
        )}
        {open && (
          <motion.div
            key="menu"
            id="mobile-menu"
            initial={{ clipPath: `circle(0px at ${at})` }}
            animate={{ clipPath: `circle(150vmax at ${at})` }}
            exit={{ clipPath: `circle(0px at ${at})`, transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] } }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 flex flex-col justify-between bg-bg px-6 pb-10 pt-28 lg:hidden"
          >
            <nav aria-label="Mobile">
              <ul className="space-y-2">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 20, opacity: 0, transition: { duration: 0.2 } }}
                    transition={{ delay: 0.2 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="tap flex items-baseline gap-4 font-display text-5xl font-bold tracking-[-0.04em]"
                    >
                      <span className="label text-accent">0{i + 1}</span>
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="label space-y-2 text-muted">
              <p>{site.locationLine}</p>
              <a href={`mailto:${site.contact.email}`} className="block text-ink">
                {site.contact.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
