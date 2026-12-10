import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { chapters } from "../data/content";
import { Reveal } from "../lib/motion";

export default function Journey() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const c = chapters[i];
  const go = (n: number) => setI((n + chapters.length) % chapters.length);

  return (
    <section id="journey" className="section">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">How I got here</p>
          <h2 className="h2 max-w-3xl">
            From building sites to making them <span className="mark-hl">findable</span>.
          </h2>
          <p className="lead">Five chapters, each one a decision to go deeper.</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <div className="card overflow-hidden">
            {/* Year rail */}
            <div className="relative border-b border-line px-5 py-6 sm:px-10">
              <div className="absolute left-5 right-5 top-1/2 h-px -translate-y-1/2 bg-line sm:left-10 sm:right-10" aria-hidden="true" />
              <div
                className="absolute left-5 top-1/2 h-px -translate-y-1/2 bg-accent transition-all duration-500 sm:left-10"
                style={{ width: `calc((100% - 2.5rem) * ${i / (chapters.length - 1)})` }}
                aria-hidden="true"
              />
              <ol className="relative flex list-none justify-between" role="tablist" aria-label="Chapters">
                {chapters.map((ch, idx) => (
                  <li key={ch.title}>
                    <button
                      role="tab"
                      aria-selected={idx === i}
                      aria-label={`Chapter ${idx + 1}: ${ch.title}, ${ch.year}`}
                      onClick={() => setI(idx)}
                      className="group flex flex-col items-center gap-2 focus-visible:outline-none"
                    >
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-full border-2 text-xs font-bold transition-all duration-300 group-focus-visible:ring-2 group-focus-visible:ring-accent ${
                          idx <= i ? "border-accent bg-accent text-white" : "border-line bg-card text-mute group-hover:border-accent"
                        } ${idx === i ? "scale-110" : ""}`}
                      >
                        {idx + 1}
                      </span>
                      <span className={`text-xs font-bold transition-colors ${idx === i ? "text-accent" : "text-mute"}`}>{ch.year}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>

            {/* Chapter body */}
            <div className="min-h-[300px] p-6 sm:p-12" role="tabpanel" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div
                  key={i}
                  initial={reduce ? false : { opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? undefined : { opacity: 0, x: -24 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-mute">
                    Chapter {String(i + 1).padStart(2, "0")} · {c.year}
                  </p>
                  <h3 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{c.title}</h3>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-soft sm:text-lg">{c.text}</p>
                  <p className="mt-6 inline-block rounded-xl border border-accent/30 bg-accent/10 px-4 py-3 text-sm font-semibold text-accent">
                    {c.benefit}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-between border-t border-line px-5 py-4 sm:px-10">
              <button onClick={() => go(i - 1)} aria-label="Previous chapter" className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-soft transition hover:border-accent hover:text-accent">
                <FaArrowLeft />
              </button>
              <span className="text-xs font-semibold text-mute">
                {i + 1} / {chapters.length}
              </span>
              <button onClick={() => go(i + 1)} aria-label="Next chapter" className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-soft transition hover:border-accent hover:text-accent">
                <FaArrowRight />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
