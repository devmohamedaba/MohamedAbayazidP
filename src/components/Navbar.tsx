import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FaBars, FaTimes, FaWhatsapp } from "react-icons/fa";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { waLink } from "../lib/site";

const links = [
  { title: "Home", to: "/" },
  { title: "About", to: "/#journey" },
  { title: "What I Do", to: "/#services" },
  { title: "Projects", to: "/projects" },
  { title: "How I Work", to: "/#process" },
  { title: "Blog", to: "/blog" },
  { title: "Contact", to: "/#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-line bg-page/85 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <a
        href="#main"
        className="absolute left-4 top-2 -translate-y-24 rounded-full bg-accent px-4 py-2 text-sm font-bold text-onaccent focus:translate-y-0"
      >
        Skip to content
      </a>
      <nav className="container-x flex h-16 items-center justify-between" aria-label="Main">
        <Link to="/" className="no-underline" aria-label="Mohamed Abayazid, home">
          <Logo />
        </Link>

        <ul className="hidden list-none items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end
                className={({ isActive }) =>
                  `whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold no-underline transition-colors hover:text-accent ${
                    isActive && !l.to.includes("#") ? "text-accent" : "text-soft"
                  }`
                }
              >
                {l.title}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-primary hidden !py-2.5 xl:inline-flex">
            <FaWhatsapp /> Let's talk
          </a>
          <ThemeToggle />
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-b border-line bg-page/95 backdrop-blur-xl lg:hidden">
          <ul className="container-x flex list-none flex-col gap-1 py-4">
            {links.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="block rounded-xl px-4 py-3 font-semibold text-ink no-underline hover:bg-elevated">
                  {l.title}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
                <FaWhatsapp /> Let's talk
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
