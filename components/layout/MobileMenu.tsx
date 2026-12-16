"use client";

import Link from "next/link";
import { MotionConfig, motion } from "motion/react";
import { nav, site } from "@/content/site";

/**
 * Full-screen mobile menu, animated with Framer Motion (motion/react).
 * It's loaded only when the menu is first opened, so it adds nothing to
 * the initial page load.
 */
export default function MobileMenu({ onClose }: { onClose: () => void }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        id="mobile-menu"
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        animate={{ clipPath: "inset(0 0 0% 0)" }}
        exit={{ clipPath: "inset(0 0 100% 0)" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 flex flex-col justify-between bg-bg px-6 pb-10 pt-28 lg:hidden"
      >
        <nav aria-label="Mobile">
          <ul className="space-y-2">
            {nav.map((item, i) => (
              <motion.li
                key={item.href}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="flex items-baseline gap-4 font-display text-5xl font-bold tracking-[-0.04em]"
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
    </MotionConfig>
  );
}
