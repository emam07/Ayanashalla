import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProject } from "@/lib/projects";
import Reveal from "@/components/reveal";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: `${p.title} — Ayaanashala`,
    description: p.summary,
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <article className="bg-bone text-ink">
      {/* Hero */}
      <section className="relative min-h-screen w-full overflow-hidden bg-ink">
        <Image
          src={project.cover}
          alt={project.title}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 px-6 pb-16 sm:px-10 sm:pb-20">
          <div className="mx-auto max-w-7xl text-bone">
            <Reveal>
              <span className="text-[10px] uppercase tracking-[0.4em] text-bone/70">
                {project.category} · {project.year}
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h1
                className="mt-6 font-display lowercase leading-[0.95]"
                style={{ fontSize: "clamp(48px, 9vw, 128px)" }}
              >
                {project.title}
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-4 text-bone/80">{project.location}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Summary + meta */}
      <section className="px-6 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-[2fr_1fr]">
          <Reveal>
            <p className="max-w-2xl font-display text-2xl leading-[1.35] text-ink sm:text-3xl">
              {project.summary}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="space-y-5 text-sm">
              {[
                ["Location", project.location],
                ["Year", project.year],
                ["Status", project.status],
                ["Area", project.area],
                ["Client", project.client],
                ["Typology", project.category],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="flex justify-between gap-6 border-b border-ink/10 pb-3"
                >
                  <dt className="text-[10px] uppercase tracking-[0.3em] text-stone">
                    {k}
                  </dt>
                  <dd className="text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Images + narrative */}
      <section className="px-6 pb-24 sm:px-10 sm:pb-32">
        <div className="mx-auto max-w-7xl space-y-16 sm:space-y-24">
          {project.images.map((src, i) => (
            <div key={src} className="space-y-12">
              <Reveal>
                <div
                  className={`relative overflow-hidden bg-shadow ${
                    i % 2 === 1
                      ? "mx-auto aspect-[3/4] max-w-2xl"
                      : "aspect-[16/10]"
                  }`}
                >
                  <Image
                    src={src}
                    alt={`${project.title} — view ${i + 1}`}
                    fill
                    sizes={
                      i % 2 === 1
                        ? "(min-width: 1024px) 60vw, 100vw"
                        : "(min-width: 1024px) 90vw, 100vw"
                    }
                    className="object-cover"
                  />
                </div>
              </Reveal>
              {project.description[i] && (
                <Reveal delay={0.1}>
                  <p className="mx-auto max-w-2xl text-lg leading-relaxed text-ink/85">
                    {project.description[i]}
                  </p>
                </Reveal>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Next project */}
      <section className="border-t border-ink/10">
        <Link
          href={`/work/${next.slug}`}
          className="group block px-6 py-16 transition-colors hover:bg-ink hover:text-bone sm:px-10 sm:py-20"
        >
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <span className="text-[10px] uppercase tracking-[0.4em] text-stone transition-colors group-hover:text-bone/70">
                Next project
              </span>
              <h3 className="mt-4 font-display text-4xl lowercase sm:text-5xl">
                {next.title}
              </h3>
            </div>
            <span className="text-[11px] uppercase tracking-[0.3em] transition-colors group-hover:text-terracotta">
              {next.location} →
            </span>
          </div>
        </Link>
      </section>
    </article>
  );
}
