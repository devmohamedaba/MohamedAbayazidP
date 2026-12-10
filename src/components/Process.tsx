import { FaCheckCircle } from "react-icons/fa";
import { process } from "../data/content";
import { Reveal } from "../lib/motion";

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">You win, I win</p>
          <h2 className="h2 max-w-3xl">
            Two sides, <span className="mark-hl">one result</span>.
          </h2>
          <p className="lead">No guesswork. We agree on every step before it starts, and you see the result when it ends.</p>
        </Reveal>

        <ol className="relative mt-14 list-none space-y-6 pl-0">
          <div className="absolute bottom-0 left-5 top-0 hidden w-px bg-line md:block" aria-hidden="true" />
          {process.map((p, idx) => (
            <Reveal key={p.n} delay={idx * 0.05}>
              <li className="relative md:pl-16">
                <span className="absolute left-0 top-6 hidden h-10 w-10 items-center justify-center rounded-full border-2 border-accent bg-page text-sm font-bold text-accent md:flex">
                  {p.n}
                </span>
                <div className="card p-6 sm:p-8">
                  <h3 className="flex items-center gap-3 text-xl font-bold">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-sm text-white md:hidden">{p.n}</span>
                    {p.title}
                  </h3>
                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    <div className="rounded-xl bg-elevated p-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-mute">You</p>
                      <p className="mt-1 text-sm leading-relaxed text-soft">{p.you}</p>
                    </div>
                    <div className="rounded-xl border border-accent/25 bg-accent/10 p-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-accent">Me</p>
                      <p className="mt-1 text-sm leading-relaxed text-ink">{p.me}</p>
                    </div>
                  </div>
                  <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-accent2">
                    <FaCheckCircle aria-hidden="true" /> Result: {p.result}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
