// Single list of public routes, shared by the sitemap generator and the post-build meta pages.
// Keep titles/descriptions in sync with the page components when you edit them.
export const routes = [
  {
    path: "/",
    priority: "1.0",
    changefreq: "weekly",
  },
  {
    path: "/projects",
    priority: "0.9",
    changefreq: "weekly",
    title: "Projects | Mohamed Abayazid",
    description:
      "Real-world web development and technical SEO projects by Mohamed Abayazid, built with React, TypeScript and Tailwind CSS.",
  },
  {
    path: "/case-study/lahazat-moments",
    priority: "0.9",
    changefreq: "monthly",
    title: "Lahazat Moments Case Study | Mohamed Abayazid",
    description:
      "How I built Lahazat Moments, a bilingual Arabic/English mental wellness platform with full RTL support and an SEO-first architecture.",
  },
  {
    path: "/services/web-development",
    priority: "0.8",
    changefreq: "monthly",
    title: "Custom Web Development | Mohamed Abayazid",
    description: "Build scalable, responsive websites tailored to your brand's goals and identity.",
  },
  {
    path: "/services/ui-ux-design",
    priority: "0.8",
    changefreq: "monthly",
    title: "UI/UX Design | Mohamed Abayazid",
    description: "Create intuitive interfaces and seamless user experiences that boost engagement.",
  },
  {
    path: "/services/seo-optimization",
    priority: "0.8",
    changefreq: "monthly",
    title: "SEO Optimization | Mohamed Abayazid",
    description: "Improve your website's visibility and organic traffic through strategic SEO practices.",
  },
  {
    path: "/services/deployment-hosting",
    priority: "0.8",
    changefreq: "monthly",
    title: "Deployment & Hosting | Mohamed Abayazid",
    description: "Launch your project with reliable hosting and continuous integration workflows.",
  },
  {
    path: "/blog",
    priority: "0.7",
    changefreq: "weekly",
    title: "Blog | Mohamed Abayazid",
    description:
      "Articles on front-end development, React, technical SEO and building bilingual web experiences by Mohamed Abayazid.",
  },
  {
    path: "/privacy-policy",
    priority: "0.3",
    changefreq: "yearly",
    title: "Privacy Policy | Mohamed Abayazid",
    description: "What information is collected through this portfolio site and how it is used.",
  },
];
