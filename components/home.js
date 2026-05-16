import Link from "next/link";
import Image from "next/image";
import { projects } from "@/lib/projects";
import Reveal from "./reveal";
import HomeHero from "./home-hero";

export default function Home() {
  const featured = projects.slice(0, 4);

  return (
    <>
      <HomeHero featured={projects[0]} />

      {/* Manifesto */}
      <section className="bg-bone px-6 py-32 sm:px-10 sm:py-48">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <span className="text-[10px] uppercase tracking-[0.4em] text-stone">
              A studio note
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 font-display text-3xl leading-[1.2] text-ink sm:text-4xl md:text-5xl">
              We build slowly, in the materials of the place where we are
              building. Every project is a long conversation with land, light,
              and lineage — the three forces that have always decided what is
              good architecture in India.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-12 flex items-center gap-4">
              <div className="h-px w-12 bg-terracotta" />
              <span className="text-[11px] uppercase tracking-[0.3em] text-stone">
                Ayaanashala · Est. MMXXI
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Selected work */}
      <section className="border-t border-ink/5 bg-bone px-6 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-16 flex items-end justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-[0.4em] text-stone">
                  Selected work
                </span>
                <h2 className="mt-4 font-display text-4xl lowercase text-ink sm:text-5xl">
                  recent projects
                </h2>
              </div>
              <Link
                href="/work"
                className="text-[11px] uppercase tracking-[0.3em] text-ink transition-colors hover:text-terracotta"
              >
                All work →
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-12 sm:gap-16 md:grid-cols-2">
            {featured.map((p, i) => (
              <Reveal
                key={p.slug}
                delay={i * 0.08}
                className={i % 2 === 1 ? "md:mt-16" : ""}
              >
                <Link href={`/work/${p.slug}`} className="group block">
                  <div
                    className={`relative overflow-hidden bg-shadow ${
                      i % 3 === 1 ? "aspect-[4/5]" : "aspect-[4/3]"
                    }`}
                  >
                    <Image
                      src={p.cover}
                      alt={p.title}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
                  </div>
                  <div className="mt-6 flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl lowercase text-ink transition-colors group-hover:text-terracotta sm:text-3xl">
                      {p.title}
                    </h3>
                    <span className="shrink-0 text-[11px] uppercase tracking-[0.3em] text-stone">
                      {p.year}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-stone">
                    {p.location} · {p.category}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Studio teaser */}
      <section className="bg-shadow px-6 py-32 text-bone sm:px-10">
        <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://picsum.photos/seed/ayaana-studio-teaser/1200/1500?grayscale"
                alt="Inside the studio"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div>
              <span className="text-[10px] uppercase tracking-[0.4em] text-bone/60">
                The studio
              </span>
              <h2 className="mt-6 font-display text-4xl lowercase sm:text-5xl">
                a practice of nine, in Bengaluru.
              </h2>
              <p className="mt-6 max-w-md leading-relaxed text-bone/80">
                Founded in 2021, Ayaanashala is a small architecture practice
                working across residential, civic, and cultural commissions in
                India. We keep our team small on purpose — every project passes
                through every hand.
              </p>
              <Link
                href="/studio"
                className="mt-10 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-bone transition-colors hover:text-terracotta"
              >
                <span className="h-px w-12 bg-current" />
                More about the studio
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
