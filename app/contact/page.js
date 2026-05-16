"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "@/components/reveal";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <main className="min-h-screen bg-bone pb-32 pt-32 sm:pt-40">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <Reveal>
          <span className="text-[10px] uppercase tracking-[0.4em] text-stone">
            Contact
          </span>
          <h1
            className="mt-6 font-display lowercase leading-[0.95] text-ink"
            style={{ fontSize: "clamp(48px, 10vw, 144px)" }}
          >
            write to the studio.
          </h1>
        </Reveal>

        <div className="mt-24 grid gap-16 md:grid-cols-[1fr_2fr] md:gap-24">
          <Reveal>
            <div className="space-y-12">
              <div>
                <h2 className="text-[10px] uppercase tracking-[0.4em] text-stone">
                  Studio
                </h2>
                <p className="mt-4 leading-relaxed text-ink">
                  44 Sankey Road
                  <br />
                  Bengaluru 560020
                  <br />
                  India
                </p>
              </div>
              <div>
                <h2 className="text-[10px] uppercase tracking-[0.4em] text-stone">
                  Email
                </h2>
                <p className="mt-4">
                  <a
                    href="mailto:studio@ayaanashala.in"
                    className="text-ink transition-colors hover:text-terracotta"
                  >
                    studio@ayaanashala.in
                  </a>
                </p>
              </div>
              <div>
                <h2 className="text-[10px] uppercase tracking-[0.4em] text-stone">
                  Telephone
                </h2>
                <p className="mt-4 text-ink">+91 80 4567 8901</p>
              </div>
              <div>
                <h2 className="text-[10px] uppercase tracking-[0.4em] text-stone">
                  Hours
                </h2>
                <p className="mt-4 leading-relaxed text-ink">
                  Mon — Fri, 10:00 — 18:30
                  <br />
                  By appointment on Saturdays
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            {sent ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-ink/15 p-10"
              >
                <h2 className="font-display text-3xl lowercase text-ink">
                  thank you.
                </h2>
                <p className="mt-4 text-stone">
                  Your note has been received. We will write back, usually
                  within two working days.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-8"
              >
                <Field label="Name" name="name" />
                <Field label="Email" name="email" type="email" />
                <Field label="Subject" name="subject" />
                <Field label="Message" name="message" textarea />
                <button
                  type="submit"
                  className="mt-4 inline-flex items-center gap-3 bg-ink px-8 py-4 text-[11px] uppercase tracking-[0.3em] text-bone transition-colors hover:bg-terracotta"
                >
                  Send note <span aria-hidden>→</span>
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </main>
  );
}

function Field({ label, name, type = "text", textarea = false }) {
  const cls =
    "w-full bg-transparent border-b border-ink/20 py-3 text-ink placeholder:text-stone/60 focus:outline-none focus:border-terracotta transition-colors";
  return (
    <label className="block">
      <span className="text-[10px] uppercase tracking-[0.3em] text-stone">
        {label}
      </span>
      {textarea ? (
        <textarea
          name={name}
          required
          rows={5}
          className={`mt-2 resize-none ${cls}`}
        />
      ) : (
        <input name={name} type={type} required className={`mt-2 ${cls}`} />
      )}
    </label>
  );
}
