import { Link } from "react-router-dom";
import { FaExternalLinkAlt } from "react-icons/fa";
import type { ProjectItem } from "../data/projects";

export default function ProjectCard({ p, showFeatures = true }: { p: ProjectItem; showFeatures?: boolean }) {
  const external = p.href !== "#";
  return (
    <article className="card group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-accent">
      {p.img ? (
        <img
          src={p.img}
          alt={`${p.title} preview`}
          loading="lazy"
          decoding="async"
          width={900}
          height={450}
          className="aspect-[2/1] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex aspect-[2/1] w-full items-end bg-gradient-to-br from-accent/25 via-elevated to-accent2/20 p-5" aria-hidden="true">
          <span className="text-xs font-bold uppercase tracking-widest text-soft">{p.category}</span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-bold uppercase tracking-wider text-accent">{p.category}</p>
        <h3 className="mt-2 text-xl font-bold leading-snug">{p.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-soft">{p.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {p.tools.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>

        {showFeatures && (
          <ul className="mt-4 list-none space-y-1.5 p-0 text-sm text-mute">
            {p.features.map((f) => (
              <li key={f} className="flex gap-2">
                <span className="text-accent" aria-hidden="true">
                  ›
                </span>
                {f}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex flex-wrap gap-3 pt-2">
          {external && (
            <a href={p.href} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-4 !py-2">
              View project <FaExternalLinkAlt className="text-[10px]" />
            </a>
          )}
          {p.caseStudyHref && (
            <Link to={p.caseStudyHref} className="btn-primary !px-4 !py-2">
              Case study
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
