import Link from "next/link";
import { nav, site } from "@/content/site";
import { SocialLinks } from "@/components/ui/SocialLinks";

/** Site footer: big sign-off, navigation, socials and copyright. */
export function Footer() {
  const year = process.env.BUILD_YEAR;
  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="container-x pb-8 pt-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="label mb-4 text-muted">Have a project in mind?</p>
            <Link
              href="/#contact"
              className="group inline-block font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.95] tracking-[-0.04em]"
            >
              Let&apos;s build it
              <span className="text-accent transition-colors group-hover:text-ink">.</span>
            </Link>
          </div>
          <nav aria-label="Footer" className="md:col-span-3">
            <p className="label mb-4 text-muted">Navigate</p>
            <ul className="space-y-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-accent">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-3">
            <p className="label mb-4 text-muted">Connect</p>
            <SocialLinks />
          </div>
        </div>

        {/* Giant brand mark */}
        <p
          aria-hidden
          className="text-outline mt-16 select-none font-display text-[clamp(7rem,30vw,26rem)] font-extrabold leading-[0.8] tracking-[-0.07em]"
        >
          {site.brand}
        </p>

        <div className="label mt-8 flex flex-col gap-2 border-t border-line pt-6 text-muted sm:flex-row sm:justify-between">
          <p>
            © {year} {site.name} · {site.brand}. All rights reserved.
          </p>
          <p>{site.locationLine}</p>
        </div>
      </div>
    </footer>
  );
}
