import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { projects } from "../data/projects";
import { Reveal } from "../lib/motion";
import ProjectCard from "./ProjectCard";

const featured = projects.filter((p) => p.featured).slice(0, 3);

export default function FeaturedProjects() {
  return (
    <section id="projects" className="section">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Case studies</p>
          <h2 className="h2">Selected work</h2>
          <p className="lead">What each project needed, what I built, and how I approached the search side.</p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <ProjectCard p={p} />
            </Reveal>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link to="/projects" className="btn-primary">
            View all projects <FaArrowRight className="text-xs" />
          </Link>
        </div>
      </div>
    </section>
  );
}
