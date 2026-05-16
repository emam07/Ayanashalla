import Image from "next/image";
import Reveal from "@/components/reveal";

export const metadata = {
  title: "Studio — Ayaanashala",
  description: "A small architecture practice based in Bengaluru, India.",
};

const team = [
  { name: "Ayaan Pradhan", role: "Founding Partner" },
  { name: "Shala Bhattacharya", role: "Founding Partner" },
  { name: "Devika Iyer", role: "Associate, Project Lead" },
  { name: "Rohan Mehta", role: "Architect" },
  { name: "Pari Saxena", role: "Architect" },
  { name: "Karthik Anand", role: "Junior Architect" },
  { name: "Meher Chowdhury", role: "Junior Architect" },
  { name: "Imran Sait", role: "Site Architect" },
  { name: "Lalita Rao", role: "Studio Manager" },
];

const practice = [
  ["Residential", "14 projects"],
  ["Cultural", "6 projects"],
  ["Hospitality", "4 projects"],
  ["Civic", "3 projects"],
  ["Master planning", "2 projects"],
];

export default function StudioPage() {
  return (
    <main className="min-h-screen bg-bone pb-32 pt-32 sm:pt-40">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <Reveal>
          <span className="text-[10px] uppercase tracking-[0.4em] text-stone">
            The studio
          </span>
          <h1
            className="mt-6 font-display lowercase leading-[0.95] text-ink"
            style={{ fontSize: "clamp(48px, 10vw, 144px)" }}
          >
            nine people, one room.
          </h1>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 grid gap-12 md:grid-cols-[1fr_2fr] md:gap-16">
            <p className="text-sm leading-relaxed text-stone">
              Ayaanashala was founded in Bengaluru in 2021 by Ayaan Pradhan and
              Shala Bhattacharya, after a decade of practice between Mumbai,
              Ahmedabad, and Mendrisio.
            </p>
            <div className="font-display text-2xl leading-[1.35] text-ink sm:text-3xl">
              <p>
                We work slowly, with our hands as much as our drawings. We do
                not take more projects than nine people can think about
                together.
              </p>
              <p className="mt-6">
                Our work begins with the place where we are asked to build — its
                weather, its quarries, the people who have always lived there.
                Architecture, for us, is the act of receiving what is already
                there and adding to it carefully.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="relative mt-24 aspect-[16/9] overflow-hidden bg-shadow">
            <Image
              src="https://picsum.photos/seed/ayaana-studio/2000/1100?grayscale"
              alt="Inside the studio"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div className="mt-24 grid gap-16 md:grid-cols-2">
          <Reveal>
            <h2 className="text-[10px] uppercase tracking-[0.4em] text-stone">
              Practice
            </h2>
            <ul className="mt-6 space-y-4 text-ink">
              {practice.map(([k, v]) => (
                <li
                  key={k}
                  className="flex justify-between border-b border-ink/10 pb-3"
                >
                  <span>{k}</span>
                  <span className="text-stone">{v}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-[10px] uppercase tracking-[0.4em] text-stone">
              Team
            </h2>
            <ul className="mt-6 space-y-4 text-ink">
              {team.map((m) => (
                <li
                  key={m.name}
                  className="flex justify-between gap-6 border-b border-ink/10 pb-3"
                >
                  <span>{m.name}</span>
                  <span className="text-right text-sm text-stone">
                    {m.role}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-24 grid gap-12 border-t border-ink/10 pt-16 md:grid-cols-3">
            <div>
              <h3 className="text-[10px] uppercase tracking-[0.4em] text-stone">
                Recognition
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-ink/90">
                <li>WAFx Award, 2024 — Konkan Pavilion</li>
                <li>IIA Awards, Shortlist, 2024 — Marwar House</li>
                <li>Dezeen Awards, Longlist, 2023</li>
              </ul>
            </div>
            <div>
              <h3 className="text-[10px] uppercase tracking-[0.4em] text-stone">
                Lectures
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-ink/90">
                <li>CEPT University, Ahmedabad — 2025</li>
                <li>Indian Institute of Architects — 2024</li>
                <li>Goa Architecture Week — 2023</li>
              </ul>
            </div>
            <div>
              <h3 className="text-[10px] uppercase tracking-[0.4em] text-stone">
                Press
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-ink/90">
                <li>Architectural Review India, May 2025</li>
                <li>Domus India, Issue 138</li>
                <li>The Hindu, Friday Review, 2023</li>
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
