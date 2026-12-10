import { useEffect, useState } from "react";
import { FaCalendarAlt, FaExternalLinkAlt } from "react-icons/fa";
import Seo from "../components/Seo";
import { SITE } from "../lib/site";

interface WpPost {
  id: number;
  link: string;
  date: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  _embedded?: { "wp:featuredmedia"?: { source_url: string }[] };
}

const strip = (html: string) => {
  const d = new DOMParser().parseFromString(html, "text/html");
  return (d.body.textContent || "").trim();
};

export default function BlogPage() {
  const [posts, setPosts] = useState<WpPost[]>([]);
  const [status, setStatus] = useState<"loading" | "done" | "error">("loading");

  useEffect(() => {
    const ctrl = new AbortController();
    fetch("https://mohamedabayazid.wordpress.com/wp-json/wp/v2/posts?_embed&per_page=12", { signal: ctrl.signal })
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      })
      .then((d: WpPost[]) => {
        setPosts(d);
        setStatus("done");
      })
      .catch((e) => {
        if (e.name !== "AbortError") setStatus("error");
      });
    return () => ctrl.abort();
  }, []);

  return (
    <div className="container-x pb-20 pt-28 sm:pt-36">
      <Seo
        title="Blog | Mohamed Abayazid"
        description="Articles on front-end development, React, technical SEO and building bilingual web experiences by Mohamed Abayazid."
        path="/blog"
      />
      <h1 className="h2">Latest articles</h1>
      <p className="lead">Notes on React, technical SEO and building fast, bilingual web experiences.</p>

      {status === "loading" && (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3" aria-busy="true">
          {[0, 1, 2].map((i) => (
            <div key={i} className="card h-56 animate-pulse" />
          ))}
        </div>
      )}

      {status === "done" && posts.length > 0 && (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => {
            const img = p._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
            return (
              <article key={p.id} className="card flex flex-col overflow-hidden transition hover:-translate-y-1 hover:border-accent">
                {img && <img src={img} alt="" loading="lazy" decoding="async" width={600} height={300} className="aspect-[2/1] w-full object-cover" />}
                <div className="flex flex-1 flex-col p-6">
                  <p className="flex items-center gap-2 text-xs text-mute">
                    <FaCalendarAlt aria-hidden="true" />
                    {new Date(p.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                  </p>
                  <h2 className="mt-2 text-lg font-bold leading-snug">{strip(p.title.rendered)}</h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-soft">{strip(p.excerpt.rendered)}</p>
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-accent no-underline">
                    Read article <FaExternalLinkAlt className="text-[10px]" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {(status === "error" || (status === "done" && posts.length === 0)) && (
        <div className="card mt-10 p-8 text-center">
          <p className="text-soft">Articles are published on my WordPress blog.</p>
          <a href={SITE.blog} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5">
            Open the blog <FaExternalLinkAlt className="text-xs" />
          </a>
        </div>
      )}
    </div>
  );
}
