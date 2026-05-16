import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-bone px-6 text-ink">
      <span className="text-[10px] uppercase tracking-[0.4em] text-stone">
        404
      </span>
      <h1 className="mt-6 font-display text-6xl lowercase sm:text-8xl">
        page unbuilt.
      </h1>
      <p className="mt-6 max-w-md text-center text-stone">
        We could not find what you were looking for. Perhaps it is still being
        drawn.
      </p>
      <Link
        href="/"
        className="mt-10 text-[11px] uppercase tracking-[0.3em] text-ink transition-colors hover:text-terracotta"
      >
        ← Return to home
      </Link>
    </main>
  );
}
