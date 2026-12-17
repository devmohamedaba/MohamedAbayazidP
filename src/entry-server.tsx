import { prerenderToNodeStream } from "react-dom/static";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";
import { ThemeProvider } from "./context/ThemeContext";

/** Render one route to an HTML string (waits for lazy route chunks). Used only by scripts/prerender.mjs. */
export async function render(url: string): Promise<string> {
  const { prelude } = await prerenderToNodeStream(
    <ThemeProvider>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </ThemeProvider>
  );
  const chunks: Buffer[] = [];
  for await (const c of prelude) chunks.push(Buffer.from(c));
  return Buffer.concat(chunks).toString("utf-8");
}
