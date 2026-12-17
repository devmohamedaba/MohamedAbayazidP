import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import Seo, { breadcrumb } from "../components/Seo";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

const filters = ["All", "Web Development", "SEO"] as const;

export default function ProjectsPage() {
  const [f, setF] = useState<(typeof filters)[number]>("All");
  const list = f === "All" ? projects : projects.filter((p) => p.category === f);

  return (
    <div className="container-x pb-20 pt-28 sm:pt-36">
      <Seo
        title="Projects | Mohamed Abayazid"
        description="Real-world web development and technical SEO projects by Mohamed Abayazid, built with React, TypeScript and Tailwind CSS."
        path="/projects"
        jsonLd={breadcrumb([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ])}
      />
      <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-accent no-underline hover:underline">
        <FaArrowLeft /> Back to home
      </Link>
      <h1 className="h2">All projects</h1>
      <p className="lead">Web development and technical SEO work, from landing pages to a bilingual platform.</p>

      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {filters.map((x) => (
          <button
            key={x}
            onClick={() => setF(x)}
            aria-pressed={f === x}
            className={`rounded-full border px-5 py-2 text-sm font-bold transition ${
              f === x ? "border-accent bg-accent text-onaccent" : "border-line bg-card text-soft hover:border-accent hover:text-accent"
            }`}
          >
            {x}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <ProjectCard key={p.title} p={p} />
        ))}
      </div>
    </div>
  );
}
