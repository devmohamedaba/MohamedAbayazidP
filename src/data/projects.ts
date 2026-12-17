export type ProjectCategory = "Web Development" | "SEO Case Studies";

export interface ProjectItem {
  title: string;
  href: string;
  caseStudyHref?: string;
  img?: string;
  description: string;
  tools: string[];
  features: string[];
  category: ProjectCategory;
  featured?: boolean;
}

export const projects: ProjectItem[] = [
  // ---------- Web Development ----------
  {
    title: "Lahazat Moments (لحظات نفسية)",
    href: "https://lahazatmoments.vercel.app/",
    caseStudyHref: "/case-study/lahazat-moments",
    img: "/projects/lahazat.webp",
    description:
      "A bilingual (Arabic/English) mental wellness platform with full RTL support, a calming purple UI, dark mode and an SEO-first article system.",
    tools: ["React", "Vite", "Tailwind", "TypeScript"],
    features: [
      "Full RTL Arabic + English i18n architecture",
      "Dark mode with a semantic color token system",
      "Automatic SEO metadata and JSON-LD generation",
    ],
    category: "Web Development",
    featured: true,
  },
  {
    title: "Mind Space (مساحة نفسية)",
    href: "https://mind-space.vercel.app/",
    img: "/projects/mindspace.webp",
    description:
      "An Arabic RTL mental health website with specialists, articles and an FAQ, in a calm sage-and-ivory palette with dark mode.",
    tools: ["React", "Vite", "Tailwind", "Google Sheets CMS"],
    features: [
      "Admin dashboard to manage articles through Google Sheets",
      "Prerendered pages, sitemap.xml and robots.txt generated at build",
      "Dark mode and the Alexandria Arabic font",
    ],
    category: "Web Development",
  },
  {
    title: "FalaFilo Portfolio",
    href: "https://falafilo-portfolio.vercel.app/",
    img: "/projects/falafilo.webp",
    description:
      "A bilingual (Arabic/English) personal site for a fitness coach in Qatar, with training programs, articles and an FAQ.",
    tools: ["React", "TypeScript", "Tailwind", "Vite"],
    features: [
      "Arabic-first RTL layout with an English version",
      "Every page prerendered to static HTML for search",
      "Content, articles and SEO text kept in typed data files",
    ],
    category: "Web Development",
  },
  {
    title: "Al-Salihat Al-Abrar Academy (أكاديمية الصالحات الأبرار)",
    href: "#",
    description:
      "An Arabic RTL website for a Quran-teaching academy, with a gold-and-emerald palette and a custom logo.",
    tools: ["React", "Vite", "Tailwind", "React Router"],
    features: [
      "RTL layout and a custom logo",
      "JSON-LD structured data, sitemap and robots.txt",
      "Open Graph tags for link previews",
    ],
    category: "Web Development",
  },
  {
    title: "HomeWithEsraa",
    href: "https://homewithesraa.vercel.app/",
    description: "A live website from my GitHub projects. Its technical SEO audit and canonical fix are documented in the case studies below.",
    tools: ["Web Development", "Vercel"],
    features: ["Hosted on Vercel", "Google Search Console set up and verified"],
    category: "Web Development",
  },
  {
    title: "Home-Tech",
    href: "https://hometech25.netlify.app/",
    img: "/projects/hometech.webp",
    description:
      "Modern landing page for a tech brand, focused on performance, clarity and responsive UI across devices.",
    tools: ["HTML", "CSS", "JavaScript"],
    features: ["Fully responsive layout", "Fast loading", "Clean UI structure"],
    category: "Web Development",
  },
  {
    title: "Weather App",
    href: "https://weatherapptest24.netlify.app/",
    img: "/projects/weatherapp.webp",
    description: "A weather app that shows the current conditions for a city, with an Arabic/English switch.",
    tools: ["React", "Material UI", "i18next", "OpenWeather API"],
    features: ["Live data from the OpenWeather API", "Arabic (RTL) and English interface", "Current, minimum and maximum temperature"],
    category: "Web Development",
  },
  {
    title: "To-Do List",
    href: "https://to-do-list-app24.netlify.app/",
    img: "/projects/todoapp.webp",
    description: "A task manager to add, edit, complete and delete tasks, with All, Done and Pending filters.",
    tools: ["React", "Material UI", "Context API"],
    features: ["Reducer-based state management", "Filter by All, Done or Pending", "Saved in the browser (localStorage)"],
    category: "Web Development",
  },

  // ---------- SEO Case Studies ----------
  {
    title: "Lahazat Moments: SEO Implementation",
    href: "https://lahazatmoments.vercel.app/",
    description:
      "Technical SEO for a bilingual React site: structured data, meta automation and crawlability fixes for a single-page app.",
    tools: ["SEO", "React", "JSON-LD"],
    features: [
      "JSON-LD structured data (Person and Article schema)",
      "Per-article meta generation with react-helmet-async",
      "Bilingual hreflang setup for Arabic/English content",
    ],
    category: "SEO Case Studies",
    featured: true,
  },
  {
    title: "HomeWithEsraa: Canonical Fix Audit",
    href: "https://homewithesraa.vercel.app/",
    description:
      "Technical SEO audit that uncovered a canonical URL pointing at the wrong domain, with a full remediation plan.",
    tools: ["SEO", "Technical Audit"],
    features: [
      "Diagnosed a critical canonical tag misconfiguration",
      "Google Search Console setup and verification",
      "On-page metadata and indexing improvements",
    ],
    category: "SEO Case Studies",
    featured: true,
  },
  {
    title: "Portfolio SEO Audit",
    href: "https://mohamedabayazid.vercel.app/",
    description:
      "SEO audit of my own React SPA portfolio: crawlability limits, prerendering and metadata fixes.",
    tools: ["SEO", "Lighthouse", "Search Console"],
    features: [
      "Identified SPA crawlability and indexing gaps",
      "Sitemap.xml and robots.txt implementation",
      "Core Web Vitals recommendations",
    ],
    category: "SEO Case Studies",
  },
  {
    title: "Keyword & Competitor Research",
    href: "#",
    description:
      "Ongoing keyword research and competitor analysis with SEMrush and Ahrefs to guide content strategy.",
    tools: ["SEO", "SEMrush", "Ahrefs"],
    features: [
      "Keyword gap analysis against competitors",
      "Search intent mapping for content planning",
      "Backlink profile monitoring",
    ],
    category: "SEO Case Studies",
  },
];
