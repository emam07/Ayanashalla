import Link from "next/link";
import Image from "next/image";
import { projects } from "@/lib/projects";
import Reveal from "@/components/reveal";

export const metadata = {
  title: "Work — Ayaanashala",
  description: "Selected built and in-progress work from the studio.",
};

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-bone pb-32 pt-32 sm:pt-40">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <Reveal>
          <span className="text-[10px] uppercase tracking-[0.4em] text-stone">
            Work · 2021 — 2026
          </span>
          <h1
            className="mt-6 font-display lowercase leading-[0.95] text-ink"
            style={{ fontSize: "clamp(48px, 10vw, 144px)" }}
          >
            selected projects
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-stone">
            A working catalogue of the buildings we have made and are making.
            Each entry holds the drawings, photographs, and the story of how the
            building took its shape.
          </p>
        </Reveal>

        <div className="mt-24 grid gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 0.08}>
              <Link href={`/work/${p.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-shadow">
                  <Image
                    src={p.cover}
                    alt={p.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-105"
                  />
                </div>
                <div className="mt-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="font-display text-2xl lowercase text-ink transition-colors group-hover:text-terracotta">
                      {p.title}
                    </h2>
                    <span className="shrink-0 text-[10px] uppercase tracking-[0.3em] text-stone">
                      {p.year}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-stone">
                    {p.location} · {p.category}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}
