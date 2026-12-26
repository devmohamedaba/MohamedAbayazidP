import { FaCheckCircle, FaDownload, FaStar, FaWhatsapp } from "react-icons/fa";
import { motion, useReducedMotion } from "framer-motion";
import { credentials } from "../data/content";
import { CountUp } from "../lib/motion";
import { CV_URL, HAS_CV, waLink } from "../lib/site";

const certified = [
  { label: "SEO Specialization · UC Davis", title: "Introduction to Google SEO (Specialization, 3 courses)" },
  { label: "Technical SEO · LinkedIn Learning", title: "Technical SEO" },
  { label: "SEO Foundations · NASBA", title: "SEO Foundations" },
].map((c) => ({ ...c, href: credentials.find((x) => x.title === c.title)?.href }));

const stats = [
  { to: 2, suffix: "+", label: "years building on the web" },
  { to: 10, suffix: "+", label: "shipped projects" },
  { to: 3, suffix: "+", label: "bilingual AR/EN projects" },
  { to: credentials.length, suffix: "", label: "SEO, AI & business certifications" },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const fade = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section className="relative overflow-hidden pt-28 sm:pt-36" aria-labelledby="hero-title">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p {...fade(0)} className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-card/70 px-4 py-2 text-xs font-bold text-soft backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent2 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent2" />
            </span>
            Open to SEO Specialist / Technical SEO roles
          </motion.p>

          <motion.h1
            id="hero-title"
            {...fade(0.08)}
            className="text-4xl font-bold leading-[1.25] tracking-tight sm:text-5xl lg:text-[3.25rem]"
          >
            Front-End Developer turned <span className="mark-hl">Technical SEO Specialist</span>.
          </motion.h1>

          <motion.p {...fade(0.16)} className="lead">
            I help businesses get found on Google. I audit what holds your site back in search, from crawling and indexing
            to structured data and Core Web Vitals, map keywords to real search intent, then implement the fixes in code
            myself. You get a clear, prioritized plan and a specialist who ships it.
          </motion.p>

          <motion.div {...fade(0.2)} className="mt-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-mute">Certified SEO training</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {certified.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-line bg-card px-3 py-2 text-xs font-bold text-soft transition hover:border-accent hover:text-ink"
                  >
                    <FaCheckCircle className="text-accent2" aria-hidden="true" />
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div {...fade(0.24)} className="mt-8 flex flex-wrap gap-3">
            <a href="#journey" className="btn-primary">
              About me
            </a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <FaWhatsapp /> Let's connect
            </a>
            {HAS_CV && (
              <a href={CV_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <FaDownload /> Download CV
              </a>
            )}
          </motion.div>
        </div>

        <motion.div {...fade(0.2)} className="relative mx-auto w-full max-w-sm">
          {/* Two counter-rotating rings (solid arcs outside, dashes inside), clipped to the photo's rectangle */}
          <div className="relative overflow-hidden rounded-[2.1rem] p-[5px]">
            <div className="absolute left-1/2 top-1/2 aspect-square w-[170%] -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
              <div
                className="h-full w-full animate-ring-cw"
                style={{
                  background:
                    "conic-gradient(rgb(var(--accent)) 0deg 90deg, transparent 90deg 180deg, rgb(var(--accent)) 180deg 270deg, transparent 270deg 360deg)",
                }}
              />
            </div>
            <div className="relative overflow-hidden rounded-[1.95rem] bg-page p-[5px]">
              <div className="absolute left-1/2 top-1/2 aspect-square w-[170%] -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
                <div
                  className="h-full w-full animate-ring-ccw"
                  style={{
                    background: "repeating-conic-gradient(rgb(var(--accent)) 0deg 3deg, transparent 3deg 7deg)",
                  }}
                />
              </div>
              <div className="relative overflow-hidden rounded-[1.75rem] border-[4px] border-page bg-page">
                <img
                  src="/hero.webp?v=2"
                  alt="Mohamed Abayazid, Front-End Developer and SEO Specialist"
                  width={720}
                  height={925}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </div>
          </div>
          <div className="card absolute -bottom-5 -left-3 flex animate-float items-center gap-2 px-4 py-3 text-sm font-bold shadow-xl sm:-left-8">
            <FaStar className="text-hl" aria-hidden="true" />
            Technical SEO · Audits · Schema
          </div>
        </motion.div>
      </div>

      <div className="container-x relative mt-20">
        <dl className="card grid grid-cols-2 divide-line sm:grid-cols-4 sm:divide-x">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col p-6 text-center">
              <dt className="order-2 mt-1 text-xs font-medium text-soft sm:text-sm">{s.label}</dt>
              <dd className="order-1 m-0 text-3xl font-bold text-accent sm:text-4xl">
                <CountUp to={s.to} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
