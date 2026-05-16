"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const VIDEOS = ["/hero-1.mp4", "/hero-2.mp4"];
const HOLD_MS = 15000; // how long each video stays at full opacity
const FADE_MS = 2400; // crossfade duration

export default function HomeHero({ featured }) {
  const [active, setActive] = useState(0);
  const refs = useRef([]);

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce) {
      refs.current.forEach((v) => v?.pause());
      return;
    }
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % VIDEOS.length);
    }, HOLD_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-ink text-bone">
      {/* Hero videos — crossfade between /hero-1.mp4 and /hero-2.mp4.
          Drop both files into /public/ to enable.
          Until they exist, the poster image is shown as a static fallback. */}
      {VIDEOS.map((src, i) => (
        <motion.video
          key={src}
          ref={(el) => {
            refs.current[i] = el;
          }}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="https://picsum.photos/seed/ayaana-hero/2400/1600?grayscale"
          className="absolute inset-0 h-full w-full object-cover"
          aria-hidden="true"
          initial={{ opacity: i === 0 ? 0.55 : 0 }}
          animate={{ opacity: active === i ? 0.55 : 0 }}
          transition={{ duration: FADE_MS / 1000, ease: "easeInOut" }}
        >
          <source src={src} type="video/mp4" />
        </motion.video>
      ))}

      {/* Tonal overlay so headline reads */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/15 to-ink/80" />

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-[10px] uppercase tracking-[0.5em] text-bone/80"
          >
            Architecture · India · Est. 2021
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 font-display lowercase leading-[0.9] tracking-tight text-bone"
            style={{ fontSize: "clamp(64px, 14vw, 220px)" }}
          >
            ayaanashala
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.9 }}
            className="mt-6 max-w-2xl font-display italic text-bone/85"
            style={{ fontSize: "clamp(18px, 2.2vw, 26px)" }}
          >
            Of land, light, and lineage.
          </motion.p>
        </div>

        {/* Scroll cue + featured chip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="px-6 pb-10 sm:px-10 sm:pb-12"
        >
          <div className="flex items-end justify-between gap-6">
            <div className="text-[10px] uppercase tracking-[0.4em] text-bone/60">
              <motion.span
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="inline-block"
              >
                ↓ Scroll
              </motion.span>
            </div>
            {featured && (
              <div className="hidden text-right sm:block">
                <div className="text-[10px] uppercase tracking-[0.4em] text-bone/50">
                  Now on site
                </div>
                <div className="mt-1 font-display text-xl lowercase text-bone">
                  {featured.title}
                </div>
                <div className="text-xs text-bone/60">
                  {featured.location} · {featured.year}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
