"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import Logo from "./logo";

const links = [
  { href: "/work", label: "Work" },
  { href: "/studio", label: "Studio" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname() || "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Pages whose hero is a dark image — nav can sit on top of the image
  const heroPage =
    pathname === "/" ||
    (pathname.startsWith("/work/") && pathname !== "/work");
  const transparent = heroPage && !scrolled;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          transparent
            ? "bg-transparent text-bone"
            : "bg-bone text-ink shadow-[0_1px_0_0_rgba(23,20,17,0.06)]"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-4 sm:px-10 sm:py-5">
          <Link
            href="/"
            className="group flex items-center gap-3 transition-colors hover:text-terracotta"
          >
            <Logo variant="mark" className="h-6 w-6" />
            <span className="hidden font-display text-base lowercase tracking-tight sm:inline">
              ayaanashala
            </span>
          </Link>

          <nav className="hidden items-center gap-10 md:flex">
            {links.map((l) => {
              const active =
                l.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`text-[11px] uppercase tracking-[0.3em] transition-colors hover:text-terracotta ${
                    active ? "text-terracotta" : ""
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            className="flex flex-col gap-1.5 md:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <span className="block h-px w-6 bg-current" />
            <span className="block h-px w-6 bg-current" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-8 bg-bone"
          >
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute right-6 top-6 text-[11px] uppercase tracking-[0.3em] text-ink hover:text-terracotta"
            >
              Close
            </button>
            {links.map((l, i) => (
              <motion.div
                key={l.href}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 + i * 0.06 }}
              >
                <Link
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-display text-5xl lowercase tracking-tight text-ink hover:text-terracotta"
                >
                  {l.label.toLowerCase()}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
