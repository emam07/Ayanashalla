"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const VIDEOS = ["/hero-1.mp4", "/hero-2.mp4"];
// How long both videos are visible together at the swap (seconds).
// The crossfade begins this far before the active video's natural end.
const FADE_S = 2.0;

export default function HomeHero({ featured }) {
  const [active, setActive] = useState(0);
  const refs = useRef([]);
  const activeRef = useRef(0);

  // Keep an up-to-date ref so the timeupdate handler doesn't see stale state
  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  // Start the first video on mount (autoplay attr would start both)
  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce) {
      refs.current.forEach((v) => v?.pause());
      return;
    }
    refs.current[0]?.play().catch(() => {});
  }, []);

  // After the crossfade completes, pause + rewind the now-hidden video so
  // it's ready to play cleanly the next time it becomes active.
  useEffect(() => {
    const t = setTimeout(
      () => {
        VIDEOS.forEach((_, i) => {
          if (i !== active) {
            const v = refs.current[i];
            if (v) {
              v.pause();
              v.currentTime = 0;
            }
          }
        });
      },
      FADE_S * 1000 + 200
    );
    return () => clearTimeout(t);
  }, [active]);

  // Watch the active video; when it's ~FADE_S from its end, kick off the next
  // one and flip `active` so framer-motion starts the opacity crossfade.
  const handleTimeUpdate = (i) => () => {
    if (activeRef.current !== i) return;
    const v = refs.current[i];
    if (!v || !v.duration || Number.isNaN(v.duration)) return;
    const remaining = v.duration - v.currentTime;
    if (remaining > 0 && remaining <= FADE_S) {
      const next = (i + 1) % VIDEOS.length;
      const nextV = refs.current[next];
      if (nextV && nextV.paused) {
        nextV.currentTime = 0;
        nextV.play().catch(() => {});
      }
      activeRef.current = next; // mark immediately to prevent re-fire
      setActive(next);
    }
  };

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-ink text-bone">
      {/* Hero videos. Each plays through in full, then crossfades to the next
          over the last FADE_S seconds. /public/hero-1.mp4 + /hero-2.mp4. */}
      {VIDEOS.map((src, i) => (
        <motion.video
          key={src}
          ref={(el) => {
            refs.current[i] = el;
          }}
          muted
          playsInline
          preload="auto"
          poster="https://picsum.photos/seed/ayaana-hero/2400/1600?grayscale"
          className="absolute inset-0 h-full w-full object-cover"
          aria-hidden="true"
          initial={{ opacity: i === 0 ? 0.55 : 0 }}
          animate={{ opacity: active === i ? 0.55 : 0 }}
          transition={{ duration: FADE_S, ease: [0.4, 0, 0.2, 1] }}
          onTimeUpdate={handleTimeUpdate(i)}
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
