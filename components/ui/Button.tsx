import Link from "next/link";
import { Magnetic } from "./Magnetic";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  external?: boolean;
  className?: string;
};

const base =
  "group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-6 py-3.5 text-sm font-medium tracking-tight tap";

const variants = {
  primary: "bg-ink text-bg hover:bg-accent hover:text-accent-ink",
  ghost: "border border-ink/80 text-ink hover:bg-ink hover:text-bg",
};

/** Arrow that nudges right on hover */
export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className={`size-4 transition-transform duration-300 group-hover:translate-x-1 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M2 8h11M9 4l4 4-4 4" />
    </svg>
  );
}

/** Pill-shaped call-to-action link used across the site (magnetic on desktop) */
export function Button({ href, children, variant = "primary", external, className = "" }: ButtonProps) {
  const cls = `${base} ${variants[variant]} ${className}`;
  if (external) {
    return (
      <Magnetic>
        <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
          {children}
          <Arrow />
        </a>
      </Magnetic>
    );
  }
  return (
    <Magnetic>
      <Link href={href} className={cls}>
        {children}
        <Arrow />
      </Link>
    </Magnetic>
  );
}
