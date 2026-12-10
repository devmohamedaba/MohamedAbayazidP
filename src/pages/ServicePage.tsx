import { Link, Navigate, useParams } from "react-router-dom";
import { FaArrowLeft, FaCheckCircle } from "react-icons/fa";
import Seo, { breadcrumb } from "../components/Seo";
import { services } from "../data/services";
import { SITE } from "../lib/site";

export default function ServicePage() {
  const { slug } = useParams<{ slug: string }>();
  const s = services.find((x) => x.slug === slug);
  if (!s) return <Navigate to="/" replace />;

  const path = `/services/${s.slug}`;
  return (
    <div className="container-x max-w-3xl pb-20 pt-28 sm:pt-36">
      <Seo
        title={`${s.title} | Mohamed Abayazid`}
        description={s.short}
        path={path}
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumb([
              { name: "Home", path: "/" },
              { name: "Services", path: "/#services" },
              { name: s.title, path },
            ]),
            {
              "@type": "Service",
              serviceType: s.title,
              description: s.short,
              url: `${SITE.url}${path}`,
              provider: { "@type": "Person", name: "Mohamed Abayazid", url: `${SITE.url}/` },
            },
          ],
        }}
      />
      <Link to="/#services" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-accent no-underline hover:underline">
        <FaArrowLeft /> Back to services
      </Link>
      <h1 className="h2">{s.title}</h1>
      <p className="lead">{s.short}</p>

      <ul className="mt-8 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2">
        {s.highlights.map((h) => (
          <li key={h} className="card flex items-center gap-3 px-4 py-3 text-sm font-semibold">
            <FaCheckCircle className="shrink-0 text-accent2" aria-hidden="true" />
            {h}
          </li>
        ))}
      </ul>

      <div className="mt-10 space-y-5 leading-relaxed text-soft">
        {s.long.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <Link to="/#contact" className="btn-primary mt-10">
        Start a project
      </Link>
    </div>
  );
}
