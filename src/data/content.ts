export interface Chapter {
  year: string;
  title: string;
  text: string;
  benefit: string;
}

// Only facts taken from the old portfolio (experience + certifications).
export const chapters: Chapter[] = [
  {
    year: "2023",
    title: "Learning to build",
    text: "I started shipping real websites with HTML, CSS and JavaScript, then moved to React, TypeScript and Tailwind CSS.",
    benefit: "You get a developer who understands the code behind the pixels.",
  },
  {
    year: "2025",
    title: "Falling for search",
    text: "I added technical SEO to my toolkit, with certified training and hands-on audits of live production sites.",
    benefit: "You get a site built to be found, not just to look good.",
  },
  {
    year: "2025",
    title: "SEO meets AI",
    text: "I studied AI-driven marketing and automation so my SEO work keeps up with how people now search.",
    benefit: "You get strategy that looks past the ten blue links.",
  },
  {
    year: "2026",
    title: "Arabic and bilingual",
    text: "I built Lahazat Moments: a bilingual RTL platform with dark mode, a token-based design system and automatic SEO metadata.",
    benefit: "You get Arabic that feels native, not translated as an afterthought.",
  },
  {
    year: "Today",
    title: "Developer + SEO",
    text: "I focus on technical SEO and front-end work together: audits, fixes and the build that makes them stick.",
    benefit: "You get one person who diagnoses the problem and ships the fix.",
  },
];

export interface LoopStep {
  id: string;
  label: string;
  title: string;
  desc: string;
  proof: string;
}

export const loop: LoopStep[] = [
  {
    id: "build",
    label: "Build",
    title: "A site worth landing on",
    desc: "React, TypeScript and Tailwind, with structure, internal links and speed planned for search before the first page is written.",
    proof: "You get a site you won't need to rebuild for SEO later.",
  },
  {
    id: "rank",
    label: "Rank",
    title: "Found when they search",
    desc: "Technical SEO, metadata, canonicals and structured data, with Search Console tracking from the first day.",
    proof: "You get a crawlable site that search engines can understand.",
  },
  {
    id: "ai",
    label: "Be cited",
    title: "Named when they ask AI",
    desc: "Clear page structure, schema and direct answers, so AI assistants and AI Overviews can quote and cite your pages.",
    proof: "You get content that is easy to read for people and machines.",
  },
  {
    id: "measure",
    label: "Measure",
    title: "Improved every round",
    desc: "Core Web Vitals, Lighthouse and Search Console data show what works. Each round makes the next one stronger.",
    proof: "You get decisions backed by your own numbers.",
  },
];

export interface ProcessStep {
  n: number;
  title: string;
  you: string;
  me: string;
  result: string;
}

export const process: ProcessStep[] = [
  {
    n: 1,
    title: "Discover",
    you: "Your goals, audience and access to the site.",
    me: "I learn the business and what the site needs to rank for.",
    result: "One goal we both agree on.",
  },
  {
    n: 2,
    title: "Audit",
    you: "What worked before, and what didn't.",
    me: "Crawlability, canonicals, Core Web Vitals and structured data gaps.",
    result: "A written audit, biggest problems first.",
  },
  {
    n: 3,
    title: "Strategy",
    you: "Approval, with any changes.",
    me: "Keyword research and site structure mapped to real search intent.",
    result: "A plan you've approved.",
  },
  {
    n: 4,
    title: "Build & optimize",
    you: "Quick feedback on drafts.",
    me: "React, TypeScript and Tailwind, built SEO-first, checked before it ships.",
    result: "Work that goes live on schedule.",
  },
  {
    n: 5,
    title: "Monitor",
    you: "News from your side: offers, sales, changes.",
    me: "Search Console and analytics reviewed, then more of what works.",
    result: "A plan that gets sharper every month.",
  },
];

export type CredentialGroup = "SEO" | "AI, Automation & Business";

export interface Credential {
  title: string;
  issuer: string;
  date: string;
  group: CredentialGroup;
  href?: string;
  skills: string[];
}

// Every entry comes from the LinkedIn certifications list. Newest first inside each group.
export const credentials: Credential[] = [
  {
    title: "Introduction to Google SEO (Specialization, 3 courses)",
    issuer: "University of California, Davis · Coursera",
    date: "Jun 2026",
    group: "SEO",
    href: "https://www.coursera.org/account/accomplishments/verify/CBYWDRHUP1F1",
    skills: ["Core Web Vitals", "EEAT", "Rich Results", "Web Analytics"],
  },
  {
    title: "Optimizing a Website for Google Search",
    issuer: "University of California, Davis · Coursera",
    date: "Jun 2026",
    group: "SEO",
    href: "https://www.coursera.org/account/accomplishments/records/UWNQU3GULERR",
    skills: ["SEO Audits", "Keyword Research", "Site Structure", "Content Optimization"],
  },
  {
    title: "Google SEO Fundamentals",
    issuer: "University of California, Davis · Coursera",
    date: "Jun 2026",
    group: "SEO",
    href: "https://www.coursera.org/account/accomplishments/records/LE5HW5LS76P7",
    skills: ["On-Page SEO", "Off-Page SEO", "Technical SEO", "Search Intent"],
  },
  {
    title: "SEO Foundations",
    issuer: "NASBA · LinkedIn Learning",
    date: "Feb 2026",
    group: "SEO",
    href: "https://www.linkedin.com/learning/seo-foundations-14828080/",
    skills: ["Keyword Research", "Link Building", "Local & Mobile SEO"],
  },
  {
    title: "Technical SEO",
    issuer: "LinkedIn Learning",
    date: "Feb 2025",
    group: "SEO",
    href: "https://www.linkedin.com/learning/technical-seo-24379762/",
    skills: ["Crawling & Indexing", "Schema Markup", "Site Speed", "SEO Audits"],
  },
  {
    title: "AI Automation Kickstart",
    issuer: "Udemy",
    date: "Jul 2025",
    group: "AI, Automation & Business",
    href: "https://www.udemy.com/certificate/UC-d3e6b0c8-2ade-4e30-801e-e4e3be53abc6/",
    skills: ["Workflow Automation", "Zapier", "Make"],
  },
  {
    title: "Marketing Automation: How to Build a Successful Campaign",
    issuer: "Madecraft · LinkedIn Learning",
    date: "Jul 2025",
    group: "AI, Automation & Business",
    href: "https://www.linkedin.com/learning/marketing-automation-how-to-build-a-successful-campaign/",
    skills: ["Marketing Automation", "Marketing Campaigns", "Lead Generation"],
  },
  {
    title: "AI For Startups",
    issuer: "Udemy",
    date: "Jun 2025",
    group: "AI, Automation & Business",
    href: "https://www.udemy.com/certificate/UC-a67da7f8-6b1b-4010-9a0c-b1f15537493c/",
    skills: ["AI-Driven Marketing", "Keyword Analysis", "AI Content Tools"],
  },
  {
    title: "Automate Your Workflows with Generative AI",
    issuer: "PMI Educational Foundation · LinkedIn Learning",
    date: "Jun 2025",
    group: "AI, Automation & Business",
    href: "https://www.linkedin.com/learning/automate-your-workflows-with-generative-ai/",
    skills: ["Workflow Automation", "Generative AI Tools"],
  },
  {
    title: "SAP Financials Essential Training",
    issuer: "NASBA · LinkedIn Learning",
    date: "Apr 2025",
    group: "AI, Automation & Business",
    href: "https://www.linkedin.com/learning/sap-financials-essential-training-2022/",
    skills: ["SAP ERP", "SAP FI"],
  },
];
