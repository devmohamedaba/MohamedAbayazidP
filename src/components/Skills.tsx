import { skillGroups } from "../data/content";
import { Reveal } from "../lib/motion";

export default function Skills() {
  return (
    <section id="skills" className="section border-y border-line bg-card/40">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Toolkit</p>
          <h2 className="h2">Code and search, side by side</h2>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => (
            <Reveal key={g.name} delay={i * 0.05}>
              <div className="card h-full p-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-accent">{g.name}</h3>
                <ul className="mt-4 flex list-none flex-wrap gap-2 p-0">
                  {g.items.map((s) => (
                    <li key={s} className="tag">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
