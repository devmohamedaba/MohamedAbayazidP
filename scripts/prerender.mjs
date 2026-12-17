// After the client build (dist/) and the SSR build (dist-server/): render every route to static HTML
// so crawlers, AI bots and link previews get the full content, headings, metadata and JSON-LD
// without running JavaScript. The browser then hydrates the same markup.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { routes } from "./routes.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const template = fs.readFileSync(path.join(dist, "index.html"), "utf-8");
const { render } = await import(pathToFileURL(path.join(root, "dist-server", "entry-server.js")).href);

// Tags every page now provides itself (via <Seo>), so the template's generic copies are removed first.
const strip = [
  /<title>[\s\S]*?<\/title>\s*/,
  /<meta name="description"[^>]*>\s*/,
  /<link rel="canonical"[^>]*>\s*/,
  /<meta property="og:(title|description|url)"[^>]*>\s*/g,
  /<meta name="twitter:(title|description)"[^>]*>\s*/g,
];

// React renders hoistable tags (title/meta/link) at the very start of the output; split them off.
function split(markup) {
  const re = /^(?:\s*(?:<title[\s\S]*?<\/title>|<meta\b[^>]*>|<link\b[^>]*>))+/;
  const m = markup.match(re);
  return m ? { head: m[0], body: markup.slice(m[0].length) } : { head: "", body: markup };
}

function build(markup, { removeHeroPreload = false } = {}) {
  const { head, body } = split(markup);
  let html = template;
  for (const re of strip) html = html.replace(re, "");
  if (removeHeroPreload) html = html.replace(/<link rel="preload" as="image"[^>]*>\s*/, "");
  html = html.replace("</head>", `${head}\n  </head>`).replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  return html;
}

const out = (rel, html) => {
  const file = path.join(dist, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
};

let n = 0;
for (const r of routes) {
  const html = build(await render(r.path), { removeHeroPreload: r.path !== "/" });
  out(r.path === "/" ? "index.html" : path.join(r.path, "index.html"), html);
  n++;
}
// Unknown URLs: Vercel serves dist/404.html with a real 404 status.
out("404.html", build(await render("/this-page-does-not-exist"), { removeHeroPreload: true }));

console.log(`prerender: wrote ${n} routes + 404.html`);
