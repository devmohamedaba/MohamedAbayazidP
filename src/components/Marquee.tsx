import type { ReactNode } from "react";
import {
  FaChartBar,
  FaChartLine,
  FaCode,
  FaCogs,
  FaFeatherAlt,
  FaFileAlt,
  FaKey,
  FaLanguage,
  FaLink,
  FaMapMarkerAlt,
  FaMobileAlt,
  FaReact,
  FaSearch,
  FaSearchengin,
  FaShareAlt,
  FaSitemap,
  FaSlidersH,
  FaTachometerAlt,
  FaUniversalAccess,
} from "react-icons/fa";
import { SiTailwindcss, SiTypescript } from "react-icons/si";

interface Item {
  label: string;
  icon: ReactNode;
  color: string;
}

// Row 1: the SEO topics, ordered from discovery to measurement.
const seoRow: Item[] = [
  { label: "Search", icon: <FaSearch />, color: "text-accent" },
  { label: "Ranking", icon: <FaChartLine />, color: "text-accent2" },
  { label: "Keywords", icon: <FaKey />, color: "text-accent" },
  { label: "Optimization", icon: <FaSlidersH />, color: "text-accent2" },
  { label: "Backlinks", icon: <FaLink />, color: "text-accent" },
  { label: "On-Page SEO", icon: <FaFileAlt />, color: "text-accent2" },
  { label: "Off-Page SEO", icon: <FaShareAlt />, color: "text-accent" },
  { label: "Technical SEO", icon: <FaCogs />, color: "text-accent2" },
  { label: "Local SEO", icon: <FaMapMarkerAlt />, color: "text-accent" },
  { label: "Content SEO", icon: <FaFeatherAlt />, color: "text-accent2" },
  { label: "Mobile SEO", icon: <FaMobileAlt />, color: "text-accent" },
  { label: "Site Speed", icon: <FaTachometerAlt />, color: "text-accent2" },
  { label: "Analytics", icon: <FaChartBar />, color: "text-accent" },
];

// Row 2: the build and measurement side, moving the other way.
const devRow: Item[] = [
  { label: "React", icon: <FaReact />, color: "text-accent2" },
  { label: "TypeScript", icon: <SiTypescript />, color: "text-accent" },
  { label: "Tailwind CSS", icon: <SiTailwindcss />, color: "text-accent2" },
  { label: "Core Web Vitals", icon: <FaTachometerAlt />, color: "text-accent" },
  { label: "Structured Data", icon: <FaSitemap />, color: "text-accent2" },
  { label: "Search Console", icon: <FaSearchengin />, color: "text-accent" },
  { label: "Arabic RTL", icon: <FaLanguage />, color: "text-accent2" },
  { label: "Accessibility", icon: <FaUniversalAccess />, color: "text-accent" },
  { label: "Clean Code", icon: <FaCode />, color: "text-accent2" },
];

function Group({ items, hidden = false }: { items: Item[]; hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 list-none items-center gap-3 p-0 pr-3" aria-hidden={hidden || undefined}>
      {items.map((m) => (
        <li
          key={m.label}
          className="flex items-center gap-3 rounded-full border border-line bg-card py-2 pl-2 pr-5 text-sm font-bold text-ink shadow-sm sm:text-base"
        >
          <span className={`flex h-9 w-9 items-center justify-center rounded-full bg-elevated text-lg ${m.color}`} aria-hidden="true">
            {m.icon}
          </span>
          {m.label}
        </li>
      ))}
    </ul>
  );
}

function Row({ items, reverse = false }: { items: Item[]; reverse?: boolean }) {
  return (
    <div className={`flex w-max hover:[animation-play-state:paused] ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}>
      <Group items={items} />
      <Group items={items} hidden />
    </div>
  );
}

export default function Marquee() {
  const all = [...seoRow, ...devRow].map((i) => i.label).join(", ");
  return (
    <div
      className="mt-20 space-y-3 overflow-hidden border-y border-line bg-card/40 py-6 [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]"
      role="group"
      aria-label={`Areas of expertise: ${all}`}
    >
      <Row items={seoRow} />
      <Row items={devRow} reverse />
    </div>
  );
}
