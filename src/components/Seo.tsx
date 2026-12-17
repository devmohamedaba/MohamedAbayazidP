import { SITE } from "../lib/site";

interface Props {
  title: string;
  description: string;
  path: string;
  jsonLd?: object;
  noindex?: boolean;
}

/**
 * Per-page metadata using React 19's built-in hoisting: <title>, <meta> and <link> rendered
 * anywhere in the tree are moved into <head> by React. The prerender script (scripts/prerender.mjs)
 * bakes these same tags into each route's static HTML, so crawlers see them without running JS.
 */
export default function Seo({ title, description, path, jsonLd, noindex }: Props) {
  const url = `${SITE.url}${path}`;
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex, follow" />}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
    </>
  );
}

export const breadcrumb = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: `${SITE.url}${it.path}`,
  })),
});
