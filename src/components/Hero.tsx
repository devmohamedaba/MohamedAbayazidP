import { FaDownload, FaStar, FaWhatsapp } from "react-icons/fa";
import { motion, useReducedMotion } from "framer-motion";
import { CountUp } from "../lib/motion";
import { CV_URL, HAS_CV, waLink } from "../lib/site";

const stats = [
  { to: 2, suffix: "+", label: "years building on the web" },
  { to: 10, suffix: "+", label: "shipped projects" },
  { to: 3, suffix: "+", label: "bilingual AR/EN projects" },
  { to: 5, suffix: "", label: "SEO & AI certifications" },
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
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgb(var(--accent)), transparent)" }}
        aria-hidden="true"
      />

      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p {...fade(0)} className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-card/70 px-4 py-2 text-xs font-bold text-soft backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent2 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent2" />
            </span>
            Available for new projects
          </motion.p>

          <motion.h1
            id="hero-title"
            {...fade(0.08)}
            className="text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl"
          >
            They search. They ask AI. They find <span className="mark-hl">you</span>.
          </motion.h1>

          <motion.p {...fade(0.16)} className="lead">
            I'm Mohamed, a Front-End Developer and SEO Specialist. I build fast React websites and
            fix what keeps them from being found, including bilingual Arabic/English products.
          </motion.p>

          <motion.div {...fade(0.24)} className="mt-8 flex flex-wrap gap-3">
            <a href="#journey" className="btn-primary">
              See how I got here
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
          <div
            className="absolute -inset-4 rounded-[2.2rem] opacity-60 blur-2xl"
            style={{ background: "linear-gradient(135deg, rgb(var(--accent) / .5), rgb(var(--accent2) / .35))" }}
            aria-hidden="true"
          />
          <div className="card relative overflow-hidden rounded-[2rem] p-2">
            <img
              src="/hero.webp"
              alt="Mohamed Abayazid, Front-End Developer and SEO Specialist"
              width={720}
              height={925}
              fetchPriority="high"
              decoding="async"
              className="aspect-[4/5] w-full rounded-[1.6rem] object-cover"
            />
          </div>
          <div className="card absolute -bottom-5 -left-3 flex animate-float items-center gap-2 px-4 py-3 text-sm font-bold shadow-xl sm:-left-8">
            <FaStar className="text-hl" aria-hidden="true" />
            React · TypeScript · SEO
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
