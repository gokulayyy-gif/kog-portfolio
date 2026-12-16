import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { Arrow, Button } from "@/components/ui/Button";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";
import { Presentation } from "@/components/ui/Presentation";
import { VideoEmbed } from "@/components/ui/VideoEmbed";

/** Pre-builds one static page per project at build time (SSG). */
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} · Case study`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.title} · Case study`,
      description: project.summary,
      url: `/work/${project.slug}`,
      images: [{ url: project.images.cover, width: 1600, height: 1000, alt: project.images.alt }],
    },
  };
}

/** Small numbered block used for each case study section */
function Block({ index, title, children }: { index: string; title: string; children: React.ReactNode }) {
  return (
    <Reveal className="grid gap-6 border-t border-line py-14 md:grid-cols-12 md:py-20">
      <div className="md:col-span-4">
        <p className="label text-accent">{index}</p>
        <h2 className="mt-3 font-display text-4xl font-bold tracking-[-0.04em]">
          {title}
          <span className="text-accent">.</span>
        </h2>
      </div>
      <div className="md:col-span-8">{children}</div>
    </Reveal>
  );
}

/** CASE STUDY page: /work/[slug] */
export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const i = projects.indexOf(project);
  const next = projects[(i + 1) % projects.length];
  const cs = project.caseStudy;

  return (
    <article className="pt-28 md:pt-36">
      {/* ---------- Intro ---------- */}
      <header className="container-x">
        <Link href="/work" className="label group inline-flex items-center gap-2 text-muted hover:text-ink">
          <Arrow className="rotate-180 group-hover:-translate-x-1 group-hover:translate-x-0" /> All work
        </Link>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <span className="label text-accent">Case study {String(i + 1).padStart(2, "0")}</span>
          {project.isPlaceholder && <PlaceholderBadge />}
        </div>
        <h1 className="mt-4 font-display text-[clamp(3rem,10vw,9rem)] font-extrabold leading-[0.88] tracking-[-0.06em]">
          {project.title}
          <span className="text-accent">.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-xl leading-relaxed text-muted">{project.summary}</p>

        <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
          {[
            ["Category", project.category],
            ["Year", project.year],
            ["Role", cs.role.slice(0, 2).join(", ")],
            ["Stack", cs.stack.slice(0, 3).join(", ")],
          ].map(([k, v]) => (
            <div key={k} className="flex flex-col bg-bg p-5">
              <dt className="label text-muted">{k}</dt>
              <dd className="mt-2 font-medium">{v}</dd>
            </div>
          ))}
        </dl>
      </header>

      {/* ---------- Cover ---------- */}
      <div className="container-x mt-14">
        <Image
          src={project.images.cover}
          alt={project.images.alt}
          width={1600}
          height={1000}
          preload
          sizes="(min-width: 1440px) 1340px, 100vw"
          className="w-full rounded-3xl bg-surface"
        />
      </div>

      {/* ---------- Story ---------- */}
      <div className="container-x mt-20">
        <Block index="01" title="The brief">
          <p className="text-xl leading-relaxed">{cs.brief}</p>
        </Block>

        <Block index="02" title="My role">
          <ul className="flex flex-wrap gap-2">
            {cs.role.map((r) => (
              <li key={r}>
                <Tag>{r}</Tag>
              </li>
            ))}
          </ul>
        </Block>

        <Block index="03" title="Process">
          <ol className="grid gap-8 sm:grid-cols-2">
            {cs.process.map((p, n) => (
              <li key={p.title}>
                <p className="label text-muted">Step {String(n + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em]">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{p.text}</p>
              </li>
            ))}
          </ol>
        </Block>

      </div>

      {/* ---------- Presentation (Behance-style, full width) ---------- */}
      <section aria-labelledby="presentation-title" className="container-x border-t border-line py-14 md:py-20">
        <Reveal className="mb-10 md:mb-14">
          <p className="label text-accent">04</p>
          <h2 id="presentation-title" className="mt-3 font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.95] tracking-[-0.04em]">
            Design presentation<span className="text-accent">.</span>
          </h2>
        </Reveal>
        {project.video && (
          <div className="mb-6 md:mb-10">
            <VideoEmbed url={project.video} title={`${project.title} video`} />
          </div>
        )}
        <Presentation slides={project.slides} title={project.title} />
      </section>

      <div className="container-x">
        <Block index="05" title="Key screens">
          <div className="grid items-end gap-6 sm:grid-cols-[1fr_auto]">
            <figure>
              <Image
                src={project.images.desktop}
                alt={`${project.title}, desktop view`}
                width={1600}
                height={1000}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="w-full rounded-2xl border border-line bg-surface"
              />
              <figcaption className="label mt-3 text-muted">Desktop</figcaption>
            </figure>
            <figure className="mx-auto w-48 sm:w-40 lg:w-52">
              <Image
                src={project.images.mobile}
                alt={`${project.title}, mobile view`}
                width={800}
                height={1400}
                sizes="208px"
                className="w-full rounded-2xl border border-line bg-surface"
              />
              <figcaption className="label mt-3 text-muted">Mobile</figcaption>
            </figure>
          </div>
        </Block>

        <Block index="06" title="Technical highlights">
          <ul className="space-y-4">
            {cs.highlights.map((h) => (
              <li key={h} className="flex gap-4 text-lg leading-relaxed">
                <span aria-hidden className="mt-3.5 h-px w-5 shrink-0 bg-accent" />
                {h}
              </li>
            ))}
          </ul>
        </Block>

        <Block index="07" title="Results">
          <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
            {cs.results.map((r) => (
              <div key={r.label} className="flex flex-col bg-bg p-6">
                <dd className="font-display text-5xl font-bold tracking-[-0.05em]">{r.value}</dd>
                <dt className="label mt-3 text-muted">{r.label}</dt>
              </div>
            ))}
          </dl>
        </Block>

        <Block index="08" title="Tech stack">
          <ul className="flex flex-wrap gap-2">
            {cs.stack.map((s) => (
              <li key={s}>
                <Tag>{s}</Tag>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            {project.liveUrl && (
              <Button href={project.liveUrl} external>
                Visit live site
              </Button>
            )}
            <Button href="/#contact" variant={project.liveUrl ? "ghost" : "primary"}>
              Start a similar project
            </Button>
          </div>
        </Block>
      </div>

      {/* ---------- Next project ---------- */}
      <Link
        href={`/work/${next.slug}`}
        className="group mt-10 block border-t border-line bg-surface transition-colors duration-500 hover:bg-ink hover:text-bg"
      >
        <div className="container-x flex flex-col gap-4 py-16 md:flex-row md:items-end md:justify-between md:py-24">
          <div>
            <p className="label text-muted group-hover:text-bg/60">Next project</p>
            <p className="mt-3 font-display text-[clamp(2.5rem,7vw,6rem)] font-extrabold leading-[0.9] tracking-[-0.05em]">
              {next.title}
              <span className="text-accent">.</span>
            </p>
          </div>
          <Arrow className="size-12" />
        </div>
      </Link>
    </article>
  );
}
