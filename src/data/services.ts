export interface ServiceItem {
  slug: string;
  title: string;
  short: string;
  long: string[];
  highlights: string[];
}

export const services: ServiceItem[] = [
  {
    slug: "web-development",
    title: "Custom Web Development",
    short: "Build scalable, responsive websites tailored to your brand's goals and identity.",
    long: [
      "I build with React, TypeScript and Tailwind CSS, structured around a component-driven architecture that stays maintainable as a project grows, not a pile of one-off pages patched together.",
      "Every site is built responsive-first and tested across real breakpoints. Performance budgets, code splitting and lazy loading are part of the build from the first commit, not an afterthought before launch.",
    ],
    highlights: ["React & TypeScript", "Component-driven architecture", "Responsive by default", "Performance from day one"],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    short: "Create intuitive interfaces and seamless user experiences that boost engagement.",
    long: [
      "I design with a token-based system: a small set of reusable colors, spacing and typography values that keep the whole interface consistent and make dark/light theming and future rebrands simple.",
      "Accessibility isn't a separate pass at the end. Focus states, contrast and keyboard navigation are considered alongside the visual design, because an interface that only works for some users isn't finished.",
    ],
    highlights: ["Design token systems", "Dark & light mode", "Accessibility (WCAG)", "Mobile-first layouts"],
  },
  {
    slug: "seo-optimization",
    title: "SEO Optimization",
    short: "Improve your website's visibility and organic traffic through strategic SEO practices.",
    long: [
      "Technical SEO is a build requirement, not an add-on: proper metadata, canonical tags, structured data (JSON-LD) and a crawlable architecture from the start. This matters most for React single-page apps, which fight search engines by default if not handled deliberately.",
      "Beyond the technical layer, I focus on Core Web Vitals and keyword strategy mapped to real search intent, not just traffic volume. The goal is visibility that converts, not just impressions.",
    ],
    highlights: ["Technical SEO audits", "JSON-LD structured data", "Core Web Vitals", "Keyword & content strategy"],
  },
  {
    slug: "deployment-hosting",
    title: "Deployment & Hosting",
    short: "Launch your project with reliable hosting and continuous integration workflows.",
    long: [
      "Projects are deployed on Vercel or Netlify with CI/CD set up so every push to the main branch ships automatically: no manual upload steps and no forgotten checklist.",
      "Launch includes the SEO groundwork that's easy to skip under deadline pressure: a generated sitemap.xml, robots.txt and search engine verification, plus monitoring so issues surface early.",
    ],
    highlights: ["CI/CD pipelines", "Vercel / Netlify", "Automated sitemap", "Post-launch monitoring"],
  },
];
