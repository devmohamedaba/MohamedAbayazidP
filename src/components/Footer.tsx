import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SITE } from "../lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-x flex flex-col items-center justify-between gap-4 py-8 text-sm text-soft sm:flex-row">
        <p className="m-0">
          © {new Date().getFullYear()} Mohamed Abayazid. Front-End Developer &amp; SEO Specialist.
        </p>
        <nav className="flex items-center gap-5" aria-label="Footer">
          <Link to="/projects" className="text-soft no-underline hover:text-accent">
            Projects
          </Link>
          <Link to="/blog" className="text-soft no-underline hover:text-accent">
            Blog
          </Link>
          <Link to="/privacy-policy" className="text-soft no-underline hover:text-accent">
            Privacy
          </Link>
          <a href={SITE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-lg text-soft hover:text-accent">
            <FaGithub />
          </a>
          <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-lg text-soft hover:text-accent">
            <FaLinkedin />
          </a>
        </nav>
      </div>
    </footer>
  );
}
