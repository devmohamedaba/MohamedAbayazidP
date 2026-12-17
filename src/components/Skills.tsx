import { useState, type ReactNode } from "react";
import {
  FaBolt,
  FaBootstrap,
  FaChartLine,
  FaCode,
  FaCss3Alt,
  FaGithub,
  FaHtml5,
  FaJsSquare,
  FaLayerGroup,
  FaMagic,
  FaPaintBrush,
  FaReact,
  FaSass,
  FaSearchengin,
  FaSpider,
  FaTachometerAlt,
  FaTools,
} from "react-icons/fa";
import {
  SiFramer,
  SiGoogleanalytics,
  SiGreensock,
  SiNextdotjs,
  SiSemrush,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import { Reveal } from "../lib/motion";

const categories: { name: string; icon: ReactNode }[] = [
  { name: "All Skills", icon: <FaLayerGroup /> },
  { name: "Styling", icon: <FaPaintBrush /> },
  { name: "Frameworks", icon: <FaCode /> },
  { name: "Tools", icon: <FaTools /> },
  { name: "Animation", icon: <FaMagic /> },
  { name: "SEO", icon: <FaSearchengin /> },
];

const pulse = "animate-pulse";

const skills: { name: string; title: string; category: string; icon: ReactNode }[] = [
  { name: "HTML", title: "HTML", category: "Styling", icon: <FaHtml5 className={`text-4xl text-orange-500 ${pulse}`} /> },
  { name: "CSS", title: "CSS3", category: "Styling", icon: <FaCss3Alt className={`text-4xl text-blue-500 ${pulse}`} /> },
  { name: "Sass", title: "SASS", category: "Styling", icon: <FaSass className={`text-4xl text-pink-500 ${pulse}`} /> },
  { name: "JavaScript", title: "JavaScript", category: "Frameworks", icon: <FaJsSquare className={`text-4xl text-yellow-500 ${pulse}`} /> },
  { name: "Typescript", title: "TypeScript", category: "Frameworks", icon: <SiTypescript className={`text-3xl text-blue-600 ${pulse}`} /> },
  { name: "React", title: "React", category: "Frameworks", icon: <FaReact className="animate-spin-medium text-4xl text-cyan-500" /> },
  { name: "Bootstrap", title: "Bootstrap", category: "Styling", icon: <FaBootstrap className={`text-4xl text-purple-600 ${pulse}`} /> },
  { name: "Tailwind", title: "Tailwind CSS", category: "Styling", icon: <SiTailwindcss className={`text-4xl text-cyan-500 ${pulse}`} /> },
  { name: "Vite", title: "Vite", category: "Tools", icon: <SiVite className={`text-4xl text-yellow-600 ${pulse}`} /> },
  // text-ink follows the theme (the old site used text-onaccent, which disappears in light mode)
  { name: "Next", title: "Next", category: "Frameworks", icon: <SiNextdotjs className={`text-4xl text-ink ${pulse}`} /> },
  { name: "GitHub", title: "GitHub", category: "Tools", icon: <FaGithub className={`text-4xl text-ink ${pulse}`} /> },
  { name: "Framer Motion", title: "Framer Motion", category: "Animation", icon: <SiFramer className={`text-4xl text-pink-500 ${pulse}`} /> },
  { name: "GSAP", title: "GSAP", category: "Animation", icon: <SiGreensock className={`text-4xl text-green-600 ${pulse}`} /> },
  { name: "Search Console", title: "Google Search Console", category: "SEO", icon: <FaSearchengin className={`text-4xl text-[#4285F4] ${pulse}`} /> },
  { name: "Analytics", title: "Google Analytics", category: "SEO", icon: <SiGoogleanalytics className={`text-4xl text-[#E37400] ${pulse}`} /> },
  { name: "SEMrush", title: "SEMrush", category: "SEO", icon: <SiSemrush className={`text-4xl text-[#FF642D] ${pulse}`} /> },
  { name: "Screaming Frog", title: "Screaming Frog", category: "SEO", icon: <FaSpider className={`text-4xl text-green-500 ${pulse}`} /> },
  { name: "PageSpeed", title: "PageSpeed Insights", category: "SEO", icon: <FaTachometerAlt className={`text-4xl text-purple-400 ${pulse}`} /> },
  { name: "GTmetrix", title: "GTmetrix", category: "SEO", icon: <FaBolt className={`text-4xl text-yellow-400 ${pulse}`} /> },
  { name: "Lighthouse", title: "Lighthouse Audits", category: "SEO", icon: <FaChartLine className={`text-4xl text-cyan-400 ${pulse}`} /> },
];

export default function Skills() {
  const [selected, setSelected] = useState("All Skills");
  const list = selected === "All Skills" ? skills : skills.filter((s) => s.category === selected);

  return (
    <section id="skills" className="section border-y border-line bg-card/40">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Skills &amp; Tools</p>
          <h2 className="h2">
            Technical <span className="mark-hl">Skills</span>
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6" role="group" aria-label="Filter skills by category">
          {categories.map((c) => (
            <button
              key={c.name}
              onClick={() => setSelected(c.name)}
              aria-pressed={selected === c.name}
              className={`flex items-center justify-center gap-2 rounded-xl border-2 p-2.5 text-sm font-bold transition-all duration-300 ${
                selected === c.name
                  ? "border-accent bg-accent text-onaccent shadow-[0_0_11px_rgb(var(--accent)/0.6)]"
                  : "border-line bg-card text-soft hover:border-accent hover:text-accent"
              }`}
            >
              {c.icon}
              {c.name}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7">
          {list.map((s) => (
            <div
              key={s.name}
              className="card flex h-[100px] flex-col items-center justify-center rounded-xl px-1 shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-accent"
            >
              <span aria-hidden="true">{s.icon}</span>
              <p className="mt-3 px-1 text-center text-sm font-bold text-accent">{s.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
