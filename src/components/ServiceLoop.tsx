import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import { loop } from "../data/content";
import { services } from "../data/services";
import { Reveal } from "../lib/motion";

/* Small illustrative mock-ups. They use a made-up brand and no real metrics. */
function Mock({ id }: { id: string }): ReactNode {
  if (id === "build")
    return (
      <div className="font-mono text-xs leading-6 text-soft">
        <p className="text-mute">// planned for search before page one</p>
        <p><span className="text-accent">const</span> page = {"{"}</p>
        <p className="pl-4">title: <span className="text-accent2">"Services | YourBrand"</span>,</p>
        <p className="pl-4">canonical: <span className="text-accent2">"/services"</span>,</p>
        <p className="pl-4">schema: <span className="text-accent2">"Service"</span>,</p>
        <p className="pl-4">lazyImages: <span className="text-hl">true</span></p>
        <p>{"}"}</p>
      </div>
    );
  if (id === "rank")
    return (
      <div className="text-sm">
        <p className="mb-3 rounded-full border border-line bg-elevated px-4 py-2 text-soft">best sneakers online</p>
        <p className="text-xs text-mute">yourbrand.com › sneakers</p>
        <p className="font-semibold text-accent">Sneakers Online: Free Delivery | YourBrand</p>
        <p className="text-xs text-soft">Clear title, unique description and rich result markup so the page stands out.</p>
      </div>
    );
  if (id === "ai")
    return (
      <div className="text-sm">
        <p className="mb-3 rounded-xl border border-line bg-elevated px-4 py-2 text-soft">Which shop has the clearest returns policy?</p>
        <p className="leading-relaxed text-soft">
          One shop that clearly explains its 30-day returns is <b className="text-ink">YourBrand</b>…
        </p>
        <p className="mt-2 text-xs text-mute">Source · yourbrand.com/returns</p>
      </div>
    );
  return (
    <div className="space-y-3 text-sm">
      {[
        ["LCP", "good", 88],
        ["CLS", "good", 95],
        ["INP", "good", 82],
      ].map(([k, , w]) => (
        <div key={k as string}>
          <div className="mb-1 flex justify-between text-xs font-semibold text-soft">
            <span>{k}</span>
            <span className="text-accent2">target: good</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-elevated">
            <div className="h-full rounded-full bg-accent2" style={{ width: `${w}%` }} />
          </div>
        </div>
      ))}
      <p className="pt-1 text-xs text-mute">Illustration only, not a real measurement.</p>
    </div>
  );
}

export default function ServiceLoop() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (paused || reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % loop.length), 6000);
    return () => clearInterval(t);
  }, [paused, reduce]);

  const s = loop[i];

  return (
    <section id="services" className="section border-y border-line bg-card/40">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">What I Do</p>
          <h2 className="h2 max-w-3xl">
            Build → Rank → Be cited → <span className="mark-hl">Measure</span>.
          </h2>
          <p className="lead">Each round, what search and AI teach us makes the next one stronger.</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <div
            className="card grid overflow-hidden lg:grid-cols-[0.8fr_1.2fr]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <div role="tablist" aria-label="Service loop" className="flex gap-2 overflow-x-auto border-b border-line p-3 lg:flex-col lg:border-b-0 lg:border-r lg:p-5">
              {loop.map((l, idx) => (
                <button
                  key={l.id}
                  role="tab"
                  aria-selected={idx === i}
                  onClick={() => setI(idx)}
                  className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-bold transition ${
                    idx === i ? "bg-accent text-onaccent" : "text-soft hover:bg-elevated hover:text-ink"
                  }`}
                >
                  <span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs ${idx === i ? "bg-black/15" : "bg-elevated"}`}>
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  {l.label}
                </button>
              ))}
              <p className="mt-auto hidden px-4 pt-4 text-xs text-mute lg:block">↻ Then it starts again.</p>
            </div>

            <div className="p-6 sm:p-10" role="tabpanel" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div
                  key={s.id}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.28 }}
                  className="grid gap-8 md:grid-cols-2"
                >
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">{s.title}</h3>
                    <p className="mt-3 leading-relaxed text-soft">{s.desc}</p>
                    <p className="mt-5 text-sm font-semibold text-accent2">{s.proof}</p>
                  </div>
                  <div className="rounded-xl border border-line bg-page p-5">
                    <Mock id={s.id} />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((sv, idx) => (
            <Reveal key={sv.slug} delay={idx * 0.06}>
              <Link
                to={`/services/${sv.slug}`}
                className="card group flex h-full flex-col p-6 no-underline transition-all duration-300 hover:-translate-y-1 hover:border-accent"
              >
                <h3 className="text-base font-bold text-ink">{sv.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-soft">{sv.short}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-accent transition-all group-hover:gap-3">
                  Learn more <FaArrowRight className="text-[10px]" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
