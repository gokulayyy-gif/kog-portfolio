import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/site";
import { Tag } from "./Tag";
import { Arrow } from "./Button";
import { PlaceholderBadge } from "./PlaceholderBadge";
import { HoverVideo } from "./HoverVideo";

/** Project card for the Selected Work grid. Image zooms and un-greys on hover. */
export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="group relative">
      <Link
        href={`/work/${project.slug}`}
        className="velocity-tilt relative block overflow-hidden rounded-3xl bg-surface"
        // Duplicate of the title link, so hidden from keyboard/screen readers
        tabIndex={-1}
        aria-hidden
      >
        <Image
          src={project.images.cover}
          alt={project.images.alt}
          width={1600}
          height={1000}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="aspect-[16/10] w-full object-cover grayscale-[60%] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] group-hover:grayscale-0"
        />
        {project.previewVideo && <HoverVideo src={project.previewVideo} />}
        <span className="label absolute left-5 top-5 rounded-full bg-bg/85 px-3 py-1.5 text-ink backdrop-blur">
          {String(index + 1).padStart(2, "0")} / {project.category}
        </span>
        {project.isPlaceholder && <PlaceholderBadge className="absolute right-5 top-5" />}
        {/* "View" circle that follows on hover */}
        <span
          aria-hidden
          className="absolute bottom-5 right-5 grid size-20 scale-0 place-items-center rounded-full bg-accent text-sm font-medium text-accent-ink transition-transform duration-500 group-hover:scale-100"
        >
          View
        </span>
      </Link>

      <div className="mt-6 flex items-start justify-between gap-6">
        <div>
          <h3 className="font-display text-2xl font-bold tracking-[-0.03em] md:text-3xl">
            <Link href={`/work/${project.slug}`} className="transition-colors hover:text-accent">
              {project.title}
            </Link>
          </h3>
          <p className="mt-2 max-w-md text-muted">{project.summary}</p>
        </div>
        <span className="label shrink-0 pt-2 text-muted">{project.year}</span>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <ul className="flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <li key={t}>
              <Tag>{t}</Tag>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-5 text-sm font-medium">
          {project.slides.length > 0 && (
            <span className="label hidden text-muted sm:inline">{project.slides.length} slides</span>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="group/l inline-flex items-center gap-1.5 hover:text-accent">
              Live site <span aria-hidden>↗</span>
            </a>
          )}
          <Link href={`/work/${project.slug}`} className="group inline-flex items-center gap-1.5 hover:text-accent">
            Case study <Arrow />
          </Link>
        </div>
      </div>
    </article>
  );
}
