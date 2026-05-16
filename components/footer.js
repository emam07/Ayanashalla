import Link from "next/link";
import Logo from "./logo";

export default function Footer() {
  return (
    <footer className="bg-ink px-6 py-16 text-bone sm:px-10 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Link
            href="/"
            className="inline-flex items-center gap-3 text-bone transition-colors hover:text-terracotta"
          >
            <Logo variant="mark" className="h-8 w-8" />
            <span className="font-display text-2xl lowercase tracking-tight">
              ayaanashala
            </span>
          </Link>
          <p className="mt-6 max-w-xs font-display text-lg italic text-bone/70">
            Of land, light, and lineage.
          </p>
        </div>

        <div>
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-bone/50">
            Studio
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-bone/90">
            44 Sankey Road
            <br />
            Bengaluru 560020
            <br />
            India
          </p>
        </div>

        <div>
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-bone/50">
            Contact
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-bone/90">
            <a
              href="mailto:studio@ayaanashala.in"
              className="transition-colors hover:text-terracotta"
            >
              studio@ayaanashala.in
            </a>
            <br />
            +91 80 4567 8901
          </p>
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-6xl flex-col items-start justify-between gap-3 border-t border-bone/10 pt-8 text-[10px] uppercase tracking-[0.3em] text-bone/40 sm:flex-row sm:items-center">
        <span>
          © {new Date().getFullYear()} Ayaanashala. All work the property of its
          clients.
        </span>
        <span>COA · IIA</span>
      </div>
    </footer>
  );
}
