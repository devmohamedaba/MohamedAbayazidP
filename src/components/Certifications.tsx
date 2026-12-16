import { FaExternalLinkAlt } from "react-icons/fa";
import { credentials } from "../data/content";
import { Reveal } from "../lib/motion";

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Certifications</p>
          <h2 className="h2">Verified training</h2>
          <p className="lead">SEO and AI-driven marketing courses from UC Davis (Coursera), LinkedIn Learning and Udemy.</p>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {credentials.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.05}>
              <div className="card flex h-full flex-col p-6">
                <p className="text-xs font-semibold text-mute">
                  {c.issuer} · {c.date}
                </p>
                <h3 className="mt-2 text-lg font-bold leading-snug">{c.title}</h3>
                <ul className="mt-4 flex list-none flex-wrap gap-2 p-0">
                  {c.skills.map((s) => (
                    <li key={s} className="tag">
                      {s}
                    </li>
                  ))}
                </ul>
                {c.href && (
                  <a href={c.href} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-accent no-underline hover:gap-3">
                    View credential <FaExternalLinkAlt className="text-[10px]" />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
