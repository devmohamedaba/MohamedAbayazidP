import { Link } from "react-router-dom";
import { FaArrowLeft, FaExternalLinkAlt } from "react-icons/fa";
import Seo, { breadcrumb } from "../components/Seo";
import { SITE } from "../lib/site";

const stack = ["React", "Vite", "TypeScript", "Tailwind CSS", "react-helmet-async"];
const path = "/case-study/lahazat-moments";

export default function CaseStudyLahazat() {
  return (
    <div className="container-x max-w-3xl pb-20 pt-28 sm:pt-36">
      <Seo
        title="Lahazat Moments Case Study | Mohamed Abayazid"
        description="How I built Lahazat Moments, a bilingual Arabic/English mental wellness platform with full RTL support and an SEO-first architecture."
        path={path}
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumb([
              { name: "Home", path: "/" },
              { name: "Projects", path: "/projects" },
              { name: "Lahazat Moments Case Study", path },
            ]),
            {
              "@type": "CreativeWork",
              name: "Lahazat Moments (لحظات نفسية)",
              description: "A bilingual Arabic/English mental wellness platform with full RTL support, dark mode and an SEO-first article system.",
              creator: { "@type": "Person", name: "Mohamed Abayazid", url: `${SITE.url}/` },
              inLanguage: ["ar", "en"],
              url: `${SITE.url}${path}`,
            },
          ],
        }}
      />
      <Link to="/projects" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-accent no-underline hover:underline">
        <FaArrowLeft /> Back to projects
      </Link>

      <h1 className="h2">Lahazat Moments (لحظات نفسية)</h1>
      <p className="lead">A bilingual mental wellness platform built RTL-first, with SEO architecture designed in from day one, not bolted on afterward.</p>

      <ul className="mt-6 flex list-none flex-wrap gap-2 p-0">
        {stack.map((t) => (
          <li key={t} className="tag">
            {t}
          </li>
        ))}
      </ul>

      <div className="mt-12 space-y-10">
        <section>
          <h2 className="mb-3 text-2xl font-bold text-accent">The problem</h2>
          <p className="leading-relaxed text-soft">
            Many Arabic mental wellness sites are English-first products with Arabic bolted on afterward: broken RTL layouts, mistranslated UI and no real SEO strategy for
            Arabic search intent. The goal was a platform that felt native in both languages from the first line of CSS.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-2xl font-bold text-accent">The approach</h2>
          <ul className="list-disc space-y-3 pl-5 leading-relaxed text-soft marker:text-accent">
            <li>Designed the i18n architecture first, before any UI, so every component flips direction (LTR/RTL) cleanly instead of being patched later.</li>
            <li>Built a semantic color token system that supports a calming purple palette and a full dark mode through CSS variables, not duplicated Tailwind classes.</li>
            <li>Treated SEO as a build requirement: per-article structured data (JSON-LD), automatic meta generation and a documented plan for SPA and social-crawler limits.</li>
          </ul>
        </section>
        <section>
          <h2 className="mb-3 text-2xl font-bold text-accent">The solution</h2>
          <p className="leading-relaxed text-soft">
            A React + Vite application with a fully bilingual content system, an article layer with automatic SEO metadata, and a dark mode driven by the same token system used across
            the whole UI. Typography was chosen for Arabic legibility (Cairo, Tajawal, IBM Plex Sans Arabic) rather than a Latin-first font stack.
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-2xl font-bold text-accent">The result</h2>
          <p className="leading-relaxed text-soft">
            A production-ready bilingual platform deployed on Vercel. The i18n and token architecture built for it is now the reusable foundation for future bilingual client work.
          </p>
        </section>
      </div>

      <a href="https://lahazatmoments.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn-primary mt-12">
        Visit live site <FaExternalLinkAlt className="text-xs" />
      </a>
    </div>
  );
}
