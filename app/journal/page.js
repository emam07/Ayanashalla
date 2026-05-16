import Image from "next/image";
import Reveal from "@/components/reveal";

export const metadata = {
  title: "Journal — Ayaanashala",
  description: "Notes from the studio on practice, material, and place.",
};

const posts = [
  {
    slug: "on-thick-walls",
    title: "On thick walls",
    excerpt:
      "Why the courtyard house keeps coming back, and what it asks of us when it does.",
    date: "2026-03-10",
    image: "https://picsum.photos/seed/ayaana-journal-1/1600/1000?grayscale",
  },
  {
    slug: "stone-from-the-same-hill",
    title: "Stone from the same hill",
    excerpt:
      "A short essay on local quarrying, and the shrinking radius within which we can still source what we build with.",
    date: "2026-01-22",
    image: "https://picsum.photos/seed/ayaana-journal-2/1600/1000?grayscale",
  },
  {
    slug: "the-monsoon-as-a-detail",
    title: "The monsoon as a detail",
    excerpt:
      "Four projects, one rain. How we are learning to draw water as part of the building, not against it.",
    date: "2025-09-04",
    image: "https://picsum.photos/seed/ayaana-journal-3/1600/1000?grayscale",
  },
  {
    slug: "the-mason-and-the-drawing",
    title: "The mason and the drawing",
    excerpt:
      "On building with the people who have built before us — and what that means for the kinds of drawings we should be making.",
    date: "2025-05-12",
    image: "https://picsum.photos/seed/ayaana-journal-4/1600/1000?grayscale",
  },
];

export default function JournalPage() {
  return (
    <main className="min-h-screen bg-bone pb-32 pt-32 sm:pt-40">
      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <Reveal>
          <span className="text-[10px] uppercase tracking-[0.4em] text-stone">
            Journal
          </span>
          <h1
            className="mt-6 font-display lowercase leading-[0.95] text-ink"
            style={{ fontSize: "clamp(48px, 10vw, 144px)" }}
          >
            notes from the studio.
          </h1>
        </Reveal>

        <div className="mt-24 space-y-16 sm:space-y-24">
          {posts.map((post, i) => (
            <Reveal key={post.slug} delay={(i % 2) * 0.08}>
              <article className="group grid items-center gap-8 md:grid-cols-[1.4fr_1fr] md:gap-12">
                <div className="relative order-2 aspect-[16/10] overflow-hidden bg-shadow md:order-1">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(min-width: 768px) 60vw, 100vw"
                    className="object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-105"
                  />
                </div>
                <div className="order-1 md:order-2">
                  <time className="text-[10px] uppercase tracking-[0.3em] text-stone">
                    {new Date(post.date).toLocaleDateString("en-IN", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                  <h2 className="mt-4 font-display text-3xl lowercase text-ink transition-colors group-hover:text-terracotta sm:text-4xl">
                    {post.title}
                  </h2>
                  <p className="mt-4 leading-relaxed text-stone">
                    {post.excerpt}
                  </p>
                  <span className="mt-6 inline-block text-[11px] uppercase tracking-[0.3em] text-ink transition-colors group-hover:text-terracotta">
                    Read essay →
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}
