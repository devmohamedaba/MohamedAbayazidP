export interface ProjectItem {
  title: string;
  href: string;
  caseStudyHref?: string;
  img?: string;
  description: string;
  tools: string[];
  features: string[];
  category: "Web Development" | "SEO";
  featured?: boolean;
}

export const projects: ProjectItem[] = [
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
    category: "SEO",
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
    category: "SEO",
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
    category: "SEO",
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
    category: "SEO",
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
    title: "To-Do-List App",
    href: "https://to-do-list-app24.netlify.app/",
    img: "/projects/todoapp.webp",
    description: "Task management app that helps users organize daily tasks with a simple, intuitive interface.",
    tools: ["React", "TypeScript", "Tailwind"],
    features: ["Add / delete tasks", "Local state management", "Responsive design"],
    category: "Web Development",
  },
  {
    title: "Weather App",
    href: "https://weatherapptest24.netlify.app/",
    img: "/projects/weatherapp.webp",
    description: "Real-time weather application with forecasts based on city search.",
    tools: ["JavaScript", "API", "CSS"],
    features: ["Live weather data", "City search support", "Dynamic UI updates"],
    category: "Web Development",
  },
  {
    title: "FalaFilo Gym",
    href: "https://devmohamedaba.github.io/FalaFilo-GYM/",
    img: "/projects/falafilo.webp",
    description: "Gym landing page designed to attract clients and present services in a modern layout.",
    tools: ["HTML", "CSS", "JavaScript"],
    features: ["Hero section with CTA", "Services showcase", "Mobile friendly"],
    category: "Web Development",
  },
  {
    title: "Dashboard UI",
    href: "https://devmohamedaba.github.io/Mohamed-Dashboard/",
    img: "/projects/dashboard.webp",
    description: "Admin dashboard interface for managing data and analytics with structured UI components.",
    tools: ["HTML", "CSS", "JavaScript"],
    features: ["Dashboard layout", "Data visualization sections", "Sidebar navigation"],
    category: "Web Development",
  },
  {
    title: "Hammer Tech",
    href: "https://devmohamedaba.github.io/Hammer-Tech/",
    img: "/projects/hammer-tech.webp",
    description: "Technology company landing page with strong branding and product presentation.",
    tools: ["HTML", "CSS", "JavaScript"],
    features: ["Modern hero section", "Services presentation", "Responsive layout"],
    category: "Web Development",
  },
  {
    title: "To-Do Classic",
    href: "https://devmohamedaba.github.io/To-Do-List/",
    description: "Classic task management app built with simple logic and a clean interface.",
    tools: ["HTML", "CSS", "JavaScript"],
    features: ["Task add/remove system", "Simple UI", "Lightweight design"],
    category: "Web Development",
  },
];
